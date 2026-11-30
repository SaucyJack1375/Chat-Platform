import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { FileMove } from '../../generated/prisma/index.js';
import { ChatwootApiService } from '../chat/chatwoot-api.service';
import { PrismaService } from '../prisma/prisma.service';
import { ArchiveService } from './archive.service';
import { ArchiveFileDto } from './archive.dto';

describe('audited archive copies', () => {
  const dto = {
    conversationId: 1,
    attachmentId: 7,
    destination: 'general',
  } satisfies ArchiveFileDto;
  const chatwoot = {
    conversation: jest.fn(),
    contact: jest.fn(),
    request: jest.fn(),
    download: jest.fn(),
  };
  const prisma = {
    fileMove: {
      upsert: jest.fn(),
      updateMany: jest.fn(),
      update: jest.fn(),
      findUniqueOrThrow: jest.fn(),
    },
  };
  let root: string;
  let service: ArchiveService;
  let move: FileMove;
  let posted: string[];
  beforeAll(async () => {
    root = await mkdtemp(join(tmpdir(), 'chat-archive-test-'));
  });
  afterAll(async () => {
    await rm(root, { recursive: true, force: true });
  });
  beforeEach(async () => {
    jest.resetAllMocks();
    posted = [];
    move = {
      id: 1,
      ...dto,
      contactIdentifier: '1',
      movedByAdminId: 3,
      movedAt: new Date(),
      archivePath: null,
      copiedAt: null,
      noteAttemptedAt: null,
      notePostedAt: null,
      processingUntil: null,
    };
    chatwoot.conversation.mockResolvedValue({ id: 1, contactId: 5 });
    chatwoot.contact.mockResolvedValue({ identifier: '1' });
    chatwoot.download.mockResolvedValue(Buffer.from('%PDF-1.4\narchive-test'));
    chatwoot.request.mockImplementation(
      (path: string, method?: string, body?: { content: string }) => {
        if (path.includes('/attachments'))
          return Promise.resolve({
            meta: { total_count: 1 },
            payload: [
              {
                id: 7,
                file_size: Buffer.byteLength('%PDF-1.4\narchive-test'),
                sender: { type: 'contact' },
                data_url:
                  'http://localhost:3000/rails/active_storage/blob/..%2f..%2ftest.pdf',
              },
            ],
          });
        if (method === 'POST' && body) {
          posted.push(body.content);
          return Promise.resolve({ id: 50 });
        }
        return Promise.resolve({
          payload: posted.map((content) => ({
            id: 50,
            private: true,
            content,
          })),
        });
      },
    );
    prisma.fileMove.upsert.mockImplementation(() =>
      Promise.resolve({ ...move }),
    );
    prisma.fileMove.findUniqueOrThrow.mockImplementation(() =>
      Promise.resolve({ ...move }),
    );
    prisma.fileMove.updateMany.mockImplementation(
      ({ data }: { data: Partial<FileMove> }) => {
        move = { ...move, ...data };
        return Promise.resolve({ count: 1 });
      },
    );
    prisma.fileMove.update.mockImplementation(
      ({ data }: { data: Partial<FileMove> }) => {
        move = { ...move, ...data };
        return Promise.resolve({ ...move });
      },
    );
    const module = await Test.createTestingModule({
      providers: [
        ArchiveService,
        { provide: PrismaService, useValue: prisma },
        { provide: ChatwootApiService, useValue: chatwoot },
        { provide: ConfigService, useValue: { getOrThrow: () => root } },
      ],
    }).compile();
    service = module.get(ArchiveService);
  });
  it('copies bytes under the allowlisted root and records the actual archiving admin', async () => {
    const receipt = await service.archive(dto, 4);
    if (!receipt.path) throw new Error('Archive returned no path');
    expect(receipt.path).toMatch(
      /^general\/conversation-1\/7-[a-zA-Z0-9._-]+\.pdf$/,
    );
    expect(receipt.path).not.toContain('/../');
    expect(await readFile(join(root, receipt.path))).toEqual(
      Buffer.from('%PDF-1.4\narchive-test'),
    );
    expect(move.movedByAdminId).toBe(4);
    expect(move.contactIdentifier).toBe('1');
    expect(move.notePostedAt).toBeInstanceOf(Date);
    expect(posted).toHaveLength(1);
    expect(posted[0]).toContain('Original attachment retained');
    await expect(service.archive(dto, 3)).resolves.toMatchObject({
      status: 'already-archived',
    });
    expect(chatwoot.download).toHaveBeenCalledTimes(1);
    expect(posted).toHaveLength(1);
  });
  it('recovers a delivered private note after a response failure without recopying or posting twice', async () => {
    const request = chatwoot.request.getMockImplementation()!;
    let fail = true;
    chatwoot.request.mockImplementation(
      (path: string, method?: string, body?: { content: string }) => {
        if (method === 'POST' && body && fail) {
          posted.push(body.content);
          fail = false;
          return Promise.reject(new Error('response lost'));
        }
        return request(path, method, body);
      },
    );
    await expect(service.archive(dto, 3)).rejects.toThrow('response lost');
    expect(move.copiedAt).toBeInstanceOf(Date);
    await expect(service.archive(dto, 3)).resolves.toMatchObject({
      status: 'archived',
    });
    expect(posted).toHaveLength(1);
    expect(chatwoot.download).toHaveBeenCalledTimes(1);
  });
  it('refuses another active archive worker and attachments outside the selected conversation', async () => {
    prisma.fileMove.updateMany.mockResolvedValueOnce({ count: 0 });
    await expect(service.archive(dto, 3)).rejects.toThrow(
      'already being processed',
    );
    await expect(
      service.archive({ ...dto, attachmentId: 99 }, 3),
    ).rejects.toThrow('not found');
    expect(chatwoot.download).not.toHaveBeenCalled();
  });

  it('does not post an audit note if a slow worker lost its lease', async () => {
    prisma.fileMove.updateMany
      .mockResolvedValueOnce({ count: 1 })
      .mockResolvedValueOnce({ count: 0 });
    await expect(service.archive(dto, 3)).rejects.toThrow('lease changed');
    expect(posted).toHaveLength(0);
    expect(move.copiedAt).toBeInstanceOf(Date);
  });
});
