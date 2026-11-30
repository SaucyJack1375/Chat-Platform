import {
  ForbiddenException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ChatwootApiService } from '../chat/chatwoot-api.service';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { MessageEventDto } from './message.dto';

@Injectable()
export class WebhooksService {
  private readonly logger = new Logger(WebhooksService.name);
  constructor(
    private readonly chatwoot: ChatwootApiService,
    private readonly prisma: PrismaService,
    private readonly mail: MailService,
  ) {}

  async message(event: MessageEventDto) {
    if (event.account.id !== this.chatwoot.accountId())
      throw new ForbiddenException('Wrong Chatwoot account');
    if (
      event.private ||
      event.message_type !== 'outgoing' ||
      event.sender?.type !== 'user'
    ) {
      return { status: 'ignored' };
    }
    const conversation = await this.chatwoot.conversation(
      event.conversation.id,
    );
    const contact = await this.chatwoot.contact(conversation.contactId);
    if (contact.availability === 'online') return { status: 'online' };
    if (
      !contact.identifier ||
      !/^[1-9]\d*$/.test(contact.identifier) ||
      !Number.isSafeInteger(Number(contact.identifier))
    ) {
      this.logger.warn(
        `Ignoring notification for unregistered contact in conversation ${conversation.id}`,
      );
      return { status: 'unregistered-client' };
    }
    const client = await this.prisma.user.findUnique({
      where: { id: Number(contact.identifier) },
      select: { email: true, role: true, chatEnabled: true },
    });
    if (!client || client.role !== 'client' || !client.chatEnabled) {
      this.logger.warn(
        `Ignoring notification for unavailable platform client in conversation ${conversation.id}`,
      );
      return { status: 'unavailable-client' };
    }

    await this.prisma.notificationWindow.upsert({
      where: { conversationId: conversation.id },
      create: { conversationId: conversation.id, attemptedAt: new Date(0) },
      update: {},
    });
    const now = new Date();
    const reservation = await this.prisma.notificationWindow.updateMany({
      where: {
        conversationId: conversation.id,
        attemptedAt: { lte: new Date(now.getTime() - 15 * 60 * 1000) },
      },
      data: { attemptedAt: now, sentAt: null },
    });
    if (!reservation.count) {
      const current = await this.prisma.notificationWindow.findUniqueOrThrow({
        where: { conversationId: conversation.id },
      });
      if (!current.sentAt) {
        throw new ServiceUnavailableException(
          'Email delivery is in progress or failed; the 15-minute safety cooldown remains active',
        );
      }
      return { status: 'throttled' };
    }
    // Keep the reservation on SMTP errors: delivery can be ambiguous after a connection loss.
    await this.mail.notifyOffline(client.email);
    await this.prisma.notificationWindow.update({
      where: { conversationId: conversation.id },
      data: { sentAt: new Date() },
    });
    this.logger.log(
      `Offline notification sent for conversation ${conversation.id}, message ${event.id}`,
    );
    return { status: 'sent' };
  }
}
