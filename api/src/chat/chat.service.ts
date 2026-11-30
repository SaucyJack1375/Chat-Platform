import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac } from 'node:crypto';

@Injectable()
export class ChatService {
  constructor(private readonly config: ConfigService) {}

  identity(userId: number) {
    const chatwootIdentifier = String(userId);
    const chatwootHash = createHmac(
      'sha256',
      this.config.getOrThrow<string>('CHATWOOT_HMAC_KEY'),
    )
      .update(chatwootIdentifier)
      .digest('hex');
    return { chatwootIdentifier, chatwootHash };
  }
}
