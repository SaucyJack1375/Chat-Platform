import { INestApplication } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import { createHmac } from 'node:crypto';
import request from 'supertest';
import { App } from 'supertest/types';
import { ArchiveModule } from '../src/archive/archive.module';
import { ArchiveService } from '../src/archive/archive.service';
import { MailService } from '../src/mail/mail.service';
import { PrismaService } from '../src/prisma/prisma.service';
import { WebhooksModule } from '../src/webhooks/webhooks.module';
import { WebhooksService } from '../src/webhooks/webhooks.service';

describe('Signed webhooks and guarded archives (e2e)', () => {
  let app: INestApplication<App>;
  let adminCookie: string;
  let clientCookie: string;
  const secret = 'a-test-webhook-signing-secret';
  const webhooks = {
    message: jest.fn().mockResolvedValue({ status: 'ignored' }),
  };
  const archive = {
    files: jest.fn().mockResolvedValue({ files: [] }),
    archive: jest.fn().mockResolvedValue({ id: 1, path: 'general/file.pdf' }),
  };
  const payload = {
    id: 1,
    event: 'message_created',
    message_type: 'outgoing',
    private: false,
    account: { id: 2 },
    conversation: { id: 1 },
    sender: { id: 3, type: 'user' },
  };
  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }),
        WebhooksModule,
        ArchiveModule,
      ],
    })
      .overrideProvider(ConfigService)
      .useValue({
        get: () => secret,
        getOrThrow: () => 'a-jwt-test-secret-at-least-thirty-two-characters',
      })
      .overrideProvider(PrismaService)
      .useValue({
        user: {
          findUnique: ({ where }: { where: { id: number } }) =>
            Promise.resolve({
              id: where.id,
              role: where.id === 3 ? 'admin' : 'client',
            }),
        },
      })
      .overrideProvider(MailService)
      .useValue({})
      .overrideProvider(WebhooksService)
      .useValue(webhooks)
      .overrideProvider(ArchiveService)
      .useValue(archive)
      .compile();
    app = module.createNestApplication({ rawBody: true });
    app.use(cookieParser());
    await app.init();
    adminCookie = `session=${module.get(JwtService).sign({ sub: '3' })}`;
    clientCookie = `session=${module.get(JwtService).sign({ sub: '1' })}`;
  });
  afterAll(async () => {
    await app.close();
  });
  beforeEach(() => {
    jest.clearAllMocks();
  });

  function signed(
    body: object,
    timestamp = String(Math.floor(Date.now() / 1000)),
    signedBody = JSON.stringify(body),
  ) {
    const signature = createHmac('sha256', secret)
      .update(`${timestamp}.${signedBody}`)
      .digest('hex');
    return request(app.getHttpServer())
      .post('/webhooks/chatwoot')
      .set('Content-Type', 'application/json')
      .set('X-Chatwoot-Timestamp', timestamp)
      .set('X-Chatwoot-Signature', `sha256=${signature}`)
      .send(JSON.stringify(body));
  }
  it('accepts Chatwoot raw-body signatures and strips message content before the handler', async () => {
    await signed({
      ...payload,
      content: 'must not be logged or sent in email',
    }).expect(200);
    expect(webhooks.message).toHaveBeenCalledWith(payload);
  });
  it('rejects missing signatures, stale timestamps and modified bytes', async () => {
    await request(app.getHttpServer())
      .post('/webhooks/chatwoot')
      .send(payload)
      .expect(401);
    await signed(payload, String(Math.floor(Date.now() / 1000) - 301)).expect(
      401,
    );
    await signed(payload, undefined, '{"different":"body"}').expect(401);
    expect(webhooks.message).not.toHaveBeenCalled();
  });
  it('rejects malformed signed message payloads', async () => {
    await signed({ ...payload, private: 'false' }).expect(400);
    await signed({ ...payload, conversation: { id: -1 } }).expect(400);
    expect(webhooks.message).not.toHaveBeenCalled();
  });
  it('requires an admin session for listing and archiving', async () => {
    for (const cookie of ['', clientCookie]) {
      await request(app.getHttpServer())
        .get('/chat/files?conversationId=1')
        .set('Cookie', cookie)
        .expect(cookie ? 403 : 401);
      await request(app.getHttpServer())
        .post('/chat/archive-file')
        .set('Cookie', cookie)
        .send({})
        .expect(cookie ? 403 : 401);
    }
    expect(archive.archive).not.toHaveBeenCalled();
  });
  it('parses file pagination and accepts only known destinations and numeric IDs', async () => {
    await request(app.getHttpServer())
      .get('/chat/files?conversationId=1')
      .set('Cookie', adminCookie)
      .expect(200);
    expect(archive.files).toHaveBeenCalledWith(1, 1);
    await request(app.getHttpServer())
      .get('/chat/files?conversationId=x')
      .set('Cookie', adminCookie)
      .expect(400);
    await request(app.getHttpServer())
      .post('/chat/archive-file')
      .set('Cookie', adminCookie)
      .send({
        conversationId: 1,
        attachmentId: 7,
        destination: '../../outside',
      })
      .expect(400);
    await request(app.getHttpServer())
      .post('/chat/archive-file')
      .set('Cookie', adminCookie)
      .send({ conversationId: 1, attachmentId: '7', destination: 'cases' })
      .expect(400);
    await request(app.getHttpServer())
      .post('/chat/archive-file')
      .set('Cookie', adminCookie)
      .send({
        conversationId: 1,
        attachmentId: 7,
        destination: 'cases',
        url: 'http://evil.example',
      })
      .expect(200);
    expect(archive.archive).toHaveBeenCalledWith(
      { conversationId: 1, attachmentId: 7, destination: 'cases' },
      3,
    );
  });
});
