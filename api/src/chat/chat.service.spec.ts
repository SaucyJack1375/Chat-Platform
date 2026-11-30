import { ConfigService } from '@nestjs/config';
import { createHmac } from 'node:crypto';
import { ChatService } from './chat.service';

describe('ChatService', () => {
  it('signs the exact string identifier with the inbox key using HMAC-SHA256', () => {
    const service = new ChatService(
      new ConfigService({ CHATWOOT_HMAC_KEY: 'test-inbox-key' }),
    );
    const identity = service.identity(42);
    expect(identity.chatwootIdentifier).toBe('42');
    expect(identity.chatwootHash).toMatch(/^[a-f0-9]{64}$/);
    expect(identity.chatwootHash).toBe(
      createHmac('sha256', 'test-inbox-key').update('42').digest('hex'),
    );
    expect(identity.chatwootHash).not.toBe(service.identity(43).chatwootHash);
  });
});
