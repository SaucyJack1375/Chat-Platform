import {
  BadGatewayException,
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { mkdir, open, rename, stat, unlink } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import {
  ChatwootApiService,
  positiveId,
  record,
} from '../chat/chatwoot-api.service';
import { PrismaService } from '../prisma/prisma.service';
import { ArchiveFileDto } from './archive.dto';

const destinations = [
  { id: 'general', name: 'General' },
  { id: 'cases', name: 'Cases' },
];

interface Attachment {
  id: number;
  filename: string;
  size: number;
  url: string;
}

@Injectable()
export class ArchiveService {
  private readonly logger = new Logger(ArchiveService.name);
  constructor(
    private readonly chatwoot: ChatwootApiService,
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async files(conversationId: number, page: number) {
    await this.chatwoot.conversation(conversationId);
    const result = await this.attachments(conversationId, page);
    const moves = await this.prisma.fileMove.findMany({
      where: {
        conversationId,
        attachmentId: { in: result.files.map((file) => file.id) },
      },
      select: {
        attachmentId: true,
        destination: true,
        archivePath: true,
        copiedAt: true,
        notePostedAt: true,
      },
    });
    return {
      page,
      hasMore: page * 100 < result.total,
      destinations,
      files: result.files.map(({ id, filename, size }) => ({
        id,
        filename,
        size,
        archives: moves
          .filter((move) => move.attachmentId === id)
          .map((move) => ({
            destination: move.destination,
            path: move.archivePath,
            copied: !!move.copiedAt,
            complete: !!move.notePostedAt,
          })),
      })),
    };
  }

  async archive(dto: ArchiveFileDto, adminId: number) {
    const conversation = await this.chatwoot.conversation(dto.conversationId);
    const contact = await this.chatwoot.contact(conversation.contactId);
    if (!contact.identifier)
      throw new BadRequestException(
        'Conversation contact has no platform identifier',
      );
    const attachment = await this.findAttachment(
      dto.conversationId,
      dto.attachmentId,
    );
    let move = await this.prisma.fileMove.upsert({
      where: {
        attachmentId_destination: {
          attachmentId: dto.attachmentId,
          destination: dto.destination,
        },
      },
      create: {
        attachmentId: dto.attachmentId,
        conversationId: dto.conversationId,
        contactIdentifier: contact.identifier,
        destination: dto.destination,
        movedByAdminId: adminId,
      },
      update: {},
    });
    if (move.conversationId !== dto.conversationId)
      throw new ConflictException(
        'Attachment archive belongs to another conversation',
      );
    if (move.notePostedAt) {
      await this.checkStored(move.archivePath, attachment.size);
      return {
        id: move.id,
        path: move.archivePath,
        status: 'already-archived',
      };
    }

    let lease = new Date(Date.now() + 120000);
    const claim = await this.prisma.fileMove.updateMany({
      where: {
        id: move.id,
        OR: [
          { processingUntil: null },
          { processingUntil: { lt: new Date() } },
        ],
      },
      data: { processingUntil: lease },
    });
    if (!claim.count)
      throw new ConflictException(
        'This archive is already being processed; retry shortly',
      );
    try {
      move = await this.prisma.fileMove.findUniqueOrThrow({
        where: { id: move.id },
      });
      if (!move.copiedAt) {
        const buffer = await this.chatwoot.download(attachment.url);
        if (buffer.length !== attachment.size)
          throw new BadGatewayException(
            'Downloaded attachment size does not match Chatwoot metadata',
          );
        const relative = `${dto.destination}/conversation-${dto.conversationId}/${dto.attachmentId}-${attachment.filename}`;
        const folder = join(
          resolve(this.config.getOrThrow<string>('ARCHIVE_ROOT')),
          dto.destination,
          `conversation-${dto.conversationId}`,
        );
        const finalPath = join(
          folder,
          `${dto.attachmentId}-${attachment.filename}`,
        );
        const temporary = join(folder, `.${randomUUID()}.tmp`);
        await mkdir(folder, { recursive: true });
        let temporaryExists = false;
        try {
          const handle = await open(temporary, 'wx', 0o600);
          temporaryExists = true;
          try {
            await handle.writeFile(buffer);
            await handle.sync();
          } finally {
            await handle.close();
          }
          await rename(temporary, finalPath);
          temporaryExists = false;
        } finally {
          if (temporaryExists) await unlink(temporary);
        }
        move = await this.prisma.fileMove.update({
          where: { id: move.id },
          data: {
            archivePath: relative,
            copiedAt: new Date(),
            movedAt: new Date(),
            movedByAdminId: adminId,
          },
        });
      } else {
        // A retry must not report success if the persistent file was removed externally.
        await this.checkStored(move.archivePath, attachment.size);
      }
      const marker = `[archive:${move.id}]`;
      if (
        move.noteAttemptedAt &&
        !(await this.findNote(dto.conversationId, marker))
      ) {
        if (Date.now() - move.noteAttemptedAt.getTime() < 30000) {
          throw new ConflictException(
            'Previous audit-note delivery is uncertain; retry after 30 seconds',
          );
        }
      } else if (move.noteAttemptedAt) {
        await this.prisma.fileMove.update({
          where: { id: move.id },
          data: { notePostedAt: new Date() },
        });
        return { id: move.id, path: move.archivePath, status: 'archived' };
      }
      const renewed = new Date(Date.now() + 120000);
      const renewedClaim = await this.prisma.fileMove.updateMany({
        where: { id: move.id, processingUntil: lease },
        data: { processingUntil: renewed, noteAttemptedAt: new Date() },
      });
      if (!renewedClaim.count)
        throw new ConflictException(
          'Archive worker lease changed; retry to finish the audit note',
        );
      lease = renewed;
      await this.chatwoot.request(
        `/conversations/${dto.conversationId}/messages`,
        'POST',
        {
          content: `${marker} Attachment ${dto.attachmentId} copied to ${dto.destination} by platform admin #${move.movedByAdminId}. Original attachment retained.`,
          message_type: 'outgoing',
          private: true,
          content_type: 'text',
        },
      );
      await this.prisma.fileMove.update({
        where: { id: move.id },
        data: { notePostedAt: new Date() },
      });
      this.logger.log(
        `Archive ${move.id} completed for attachment ${dto.attachmentId}`,
      );
      return { id: move.id, path: move.archivePath, status: 'archived' };
    } finally {
      await this.prisma.fileMove.updateMany({
        where: { id: move.id, processingUntil: lease },
        data: { processingUntil: null },
      });
    }
  }

  private async checkStored(path: string | null, size: number) {
    if (!path) throw new ConflictException('Archive record has no stored path');
    let stored;
    try {
      stored = await stat(
        join(resolve(this.config.getOrThrow<string>('ARCHIVE_ROOT')), path),
      );
    } catch (error: unknown) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'ENOENT'
      ) {
        throw new ConflictException(
          'Archived file is missing from storage; restore it before retrying',
        );
      }
      throw error;
    }
    if (!stored.isFile() || stored.size !== size)
      throw new ConflictException(
        'Archived file size does not match the original attachment',
      );
  }

  private async attachments(conversationId: number, page: number) {
    const result = record(
      await this.chatwoot.request(
        `/conversations/${conversationId}/attachments?page=${page}`,
      ),
    );
    const meta = record(result.meta);
    if (
      !Array.isArray(result.payload) ||
      typeof meta.total_count !== 'number' ||
      !Number.isSafeInteger(meta.total_count) ||
      meta.total_count < 0
    ) {
      throw new BadGatewayException('Chatwoot returned invalid attachments');
    }
    const files: Attachment[] = [];
    for (const raw of result.payload) {
      const item = record(raw);
      if (record(item.sender).type !== 'contact') continue;
      if (!item.data_url) continue;
      if (
        typeof item.data_url !== 'string' ||
        typeof item.file_size !== 'number' ||
        !Number.isSafeInteger(item.file_size) ||
        item.file_size < 0
      ) {
        throw new BadGatewayException(
          'Chatwoot returned invalid file metadata',
        );
      }
      let filename: string;
      try {
        filename = decodeURIComponent(
          new URL(item.data_url).pathname.split('/').pop() || 'attachment',
        );
      } catch {
        throw new BadGatewayException(
          'Chatwoot returned an invalid attachment URL',
        );
      }
      filename =
        filename
          .replace(/[^a-zA-Z0-9._-]/g, '_')
          .replace(/^\.+/, '')
          .slice(-120) || 'attachment';
      files.push({
        id: positiveId(item.id),
        filename,
        size: item.file_size,
        url: item.data_url,
      });
    }
    return { files, total: meta.total_count };
  }

  private async findAttachment(conversationId: number, id: number) {
    for (let page = 1; page <= 100; page++) {
      const result = await this.attachments(conversationId, page);
      const found = result.files.find((file) => file.id === id);
      if (found) return found;
      if (page * 100 >= result.total)
        throw new NotFoundException(
          'Attachment not found in this conversation',
        );
    }
    throw new BadGatewayException(
      'Conversation exceeds the archive lookup limit',
    );
  }

  private async findNote(conversationId: number, marker: string) {
    let before = '';
    for (let page = 0; page < 100; page++) {
      const result = record(
        await this.chatwoot.request(
          `/conversations/${conversationId}/messages${before}`,
        ),
      );
      if (!Array.isArray(result.payload))
        throw new BadGatewayException('Invalid Chatwoot messages');
      if (!result.payload.length) return false;
      const messages = result.payload.map(record);
      if (
        messages.some(
          (message) =>
            message.private === true &&
            typeof message.content === 'string' &&
            message.content.startsWith(`${marker} `),
        )
      )
        return true;
      const oldest = Math.min(
        ...messages.map((message) => positiveId(message.id)),
      );
      const next = `?before=${oldest}`;
      if (next === before)
        throw new BadGatewayException(
          'Chatwoot message pagination did not advance',
        );
      before = next;
    }
    throw new BadGatewayException(
      'Could not confirm previous audit note within lookup limit',
    );
  }
}
