import {
  BadGatewayException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { ChatwootApiService } from '../chat/chatwoot-api.service';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { MessageEventDto } from './message.dto';
import { WebhooksService } from './webhooks.service';

describe('offline notifications', () => {
  const event = {
    id: 8,
    event: 'message_created',
    account: { id: 2 },
    conversation: { id: 1 },
    message_type: 'outgoing',
    private: false,
    sender: { id: 3, type: 'user' },
  } satisfies MessageEventDto;
  const chatwoot = {
    accountId: () => 2,
    conversation: jest.fn(),
    contact: jest.fn(),
  };
  const mail = { notifyOffline: jest.fn() };
  const window = {
    upsert: jest.fn(),
    updateMany: jest.fn(),
    update: jest.fn(),
    findUniqueOrThrow: jest.fn(),
  };
  const prisma = {
    user: { findUnique: jest.fn() },
    notificationWindow: window,
  };
  let service: WebhooksService;
  let attemptedAt: Date;
  let sentAt: Date | null;
  beforeEach(async () => {
    jest.resetAllMocks();
    jest.useFakeTimers().setSystemTime(new Date('2026-11-30T12:00:00Z'));
    attemptedAt = new Date(0);
    sentAt = null;
    chatwoot.conversation.mockResolvedValue({ id: 1, contactId: 5 });
    chatwoot.contact.mockResolvedValue({
      id: 5,
      identifier: '1',
      availability: 'offline',
    });
    prisma.user.findUnique.mockResolvedValue({
      email: 'client@test.local',
      role: 'client',
      chatEnabled: true,
    });
    window.updateMany.mockImplementation(
      ({
        where,
        data,
      }: {
        where: { attemptedAt: { lte: Date } };
        data: { attemptedAt: Date };
      }) => {
        if (attemptedAt > where.attemptedAt.lte)
          return Promise.resolve({ count: 0 });
        attemptedAt = data.attemptedAt;
        sentAt = null;
        return Promise.resolve({ count: 1 });
      },
    );
    window.update.mockImplementation(({ data }: { data: { sentAt: Date } }) => {
      sentAt = data.sentAt;
      return Promise.resolve({});
    });
    window.findUniqueOrThrow.mockImplementation(() =>
      Promise.resolve({ attemptedAt, sentAt }),
    );
    const module = await Test.createTestingModule({
      providers: [
        WebhooksService,
        { provide: ChatwootApiService, useValue: chatwoot },
        { provide: PrismaService, useValue: prisma },
        { provide: MailService, useValue: mail },
      ],
    }).compile();
    service = module.get(WebhooksService);
  });
  afterEach(() => jest.useRealTimers());

  it.each([
    { ...event, private: true },
    { ...event, message_type: 'incoming' },
    { ...event, sender: { id: 9, type: 'agent_bot' } },
  ])('ignores client messages, private notes and bots', async (payload) => {
    await expect(service.message(payload)).resolves.toEqual({
      status: 'ignored',
    });
    expect(chatwoot.contact).not.toHaveBeenCalled();
    expect(mail.notifyOffline).not.toHaveBeenCalled();
  });
  it('does not send to online or disabled clients', async () => {
    chatwoot.contact.mockResolvedValueOnce({
      identifier: '1',
      availability: 'online',
    });
    await expect(service.message(event)).resolves.toEqual({ status: 'online' });
    prisma.user.findUnique.mockResolvedValueOnce({
      role: 'client',
      chatEnabled: false,
    });
    await expect(service.message(event)).resolves.toEqual({
      status: 'unavailable-client',
    });
    expect(mail.notifyOffline).not.toHaveBeenCalled();
  });
  it('resolves the recipient from the platform DB and enforces the exact 15-minute boundary', async () => {
    await expect(service.message(event)).resolves.toEqual({ status: 'sent' });
    await expect(service.message(event)).resolves.toEqual({
      status: 'throttled',
    });
    jest.advanceTimersByTime(899999);
    await expect(service.message(event)).resolves.toEqual({
      status: 'throttled',
    });
    expect(mail.notifyOffline).toHaveBeenCalledTimes(1);
    expect(mail.notifyOffline).toHaveBeenCalledWith('client@test.local');
    jest.advanceTimersByTime(1);
    await expect(service.message(event)).resolves.toEqual({ status: 'sent' });
    expect(mail.notifyOffline).toHaveBeenCalledTimes(2);
  });
  it('keeps an explicit failed-delivery cooldown rather than risking duplicate SMTP deliveries', async () => {
    mail.notifyOffline.mockRejectedValueOnce(new BadGatewayException());
    await expect(service.message(event)).rejects.toBeInstanceOf(
      BadGatewayException,
    );
    await expect(service.message(event)).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    expect(mail.notifyOffline).toHaveBeenCalledTimes(1);
  });
});
