import {
  BadGatewayException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new BadGatewayException('Chatwoot returned an invalid object');
  }
  return value as Record<string, unknown>;
}

export function positiveId(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value <= 0) {
    throw new BadGatewayException('Chatwoot returned an invalid ID');
  }
  return value;
}

@Injectable()
export class ChatwootApiService {
  private readonly logger = new Logger(ChatwootApiService.name);
  constructor(private readonly config: ConfigService) {}

  accountId() {
    const id = this.config.get<number>('CHATWOOT_ACCOUNT_ID');
    if (!id)
      throw new ServiceUnavailableException(
        'CHATWOOT_ACCOUNT_ID is not configured',
      );
    return id;
  }

  async request(path: string, method = 'GET', body?: object): Promise<unknown> {
    const token = this.config.get<string>('CHATWOOT_API_TOKEN');
    if (!token)
      throw new ServiceUnavailableException(
        'CHATWOOT_API_TOKEN is not configured',
      );
    const base = this.config
      .getOrThrow<string>('CHATWOOT_URL')
      .replace(/\/$/, '');
    const response = await this.fetch(
      `${base}/api/v1/accounts/${this.accountId()}${path}`,
      {
        method,
        redirect: 'error',
        signal: AbortSignal.timeout(10000),
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
      },
    );
    if (!response.ok) {
      this.logger.warn(
        `Chatwoot Application API returned HTTP ${response.status}`,
      );
      throw new BadGatewayException(
        `Chatwoot returned HTTP ${response.status}; check account/API token permissions`,
      );
    }
    const text = await response.text();
    try {
      const result: unknown = JSON.parse(text);
      return result;
    } catch {
      throw new BadGatewayException('Chatwoot returned invalid JSON');
    }
  }

  async conversation(id: number) {
    const conversation = record(await this.request(`/conversations/${id}`));
    const meta = record(conversation.meta);
    const sender = record(meta.sender);
    if (positiveId(conversation.id) !== id)
      throw new BadGatewayException(
        'Chatwoot returned a different conversation',
      );
    return {
      id: positiveId(conversation.id),
      contactId: positiveId(sender.id),
    };
  }

  async contact(id: number) {
    const envelope = record(await this.request(`/contacts/${id}`));
    const contact = record(envelope.payload);
    if (
      positiveId(contact.id) !== id ||
      (contact.identifier !== null && typeof contact.identifier !== 'string') ||
      !['online', 'offline'].includes(String(contact.availability_status))
    ) {
      throw new BadGatewayException('Chatwoot returned an invalid contact');
    }
    return {
      id,
      identifier: contact.identifier,
      availability: contact.availability_status,
    };
  }

  async download(rawUrl: string): Promise<Buffer> {
    let url = this.downloadUrl(rawUrl);
    const signal = AbortSignal.timeout(20000);
    for (let redirects = 0; redirects <= 5; redirects++) {
      const response = await this.fetch(url, { redirect: 'manual', signal });
      if ([301, 302, 303, 307, 308].includes(response.status)) {
        await response.body?.cancel();
        const location = response.headers.get('location');
        if (!location)
          throw new BadGatewayException(
            'Attachment redirect has no destination',
          );
        url = this.downloadUrl(new URL(location, url).toString());
        continue;
      }
      if (!response.ok || !response.body)
        throw new BadGatewayException('Could not download Chatwoot attachment');
      const max = 40 * 1024 * 1024;
      if (Number(response.headers.get('content-length')) > max) {
        await response.body.cancel();
        throw new BadGatewayException(
          'Attachment exceeds the 40 MiB archive limit',
        );
      }
      const reader = response.body.getReader();
      const chunks: Buffer[] = [];
      let size = 0;
      try {
        for (;;) {
          const next = await reader.read();
          if (next.done) break;
          size += next.value.byteLength;
          if (size > max)
            throw new BadGatewayException(
              'Attachment exceeds the 40 MiB archive limit',
            );
          chunks.push(Buffer.from(next.value));
        }
      } finally {
        await reader.cancel();
      }
      return Buffer.concat(chunks, size);
    }
    throw new BadGatewayException('Too many attachment redirects');
  }

  private downloadUrl(raw: string): string {
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      throw new BadGatewayException('Invalid Chatwoot attachment URL');
    }
    const internal = new URL(this.config.getOrThrow<string>('CHATWOOT_URL'));
    const publicUrl = new URL(
      this.config.getOrThrow<string>('CHATWOOT_PUBLIC_URL'),
    );
    if (
      ![internal.origin, publicUrl.origin].includes(url.origin) ||
      url.username ||
      url.password ||
      !url.pathname.startsWith('/rails/active_storage/')
    ) {
      throw new BadGatewayException(
        'Attachment URL is outside the configured Chatwoot storage',
      );
    }
    url.protocol = internal.protocol;
    url.host = internal.host;
    url.hash = '';
    return url.toString();
  }

  private async fetch(url: string, options: RequestInit) {
    try {
      return await fetch(url, options);
    } catch (error: unknown) {
      if (
        error instanceof Error &&
        ['TypeError', 'TimeoutError', 'AbortError'].includes(error.name)
      ) {
        throw new BadGatewayException('Chatwoot connection failed');
      }
      throw error;
    }
  }
}
