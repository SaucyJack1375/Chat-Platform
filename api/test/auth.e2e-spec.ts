import { Controller, Get, INestApplication, UseGuards } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import cookieParser from 'cookie-parser';
import { createHmac } from 'node:crypto';
import request from 'supertest';
import { App } from 'supertest/types';
import { UserRole } from '../generated/prisma/index.js';
import { AdminGuard } from '../src/auth/admin.guard';
import { AuthGuard } from '../src/auth/auth.guard';
import { AuthModule } from '../src/auth/auth.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { UsersModule } from '../src/users/users.module';

@Controller('test')
class TestController {
  @Get('authenticated')
  @UseGuards(AuthGuard)
  authenticated() {
    return { ok: true };
  }

  @Get('admin')
  @UseGuards(AdminGuard)
  admin() {
    return { ok: true };
  }
}

describe('Authentication (e2e)', () => {
  let app: INestApplication<App>;
  let role: UserRole;
  let exists: boolean;
  let passwordHash: string;
  let chatEnabled: boolean;

  async function createApp(nodeEnv: string): Promise<INestApplication<App>> {
    const module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }),
        AuthModule,
        UsersModule,
      ],
      controllers: [TestController],
    })
      .overrideProvider(ConfigService)
      .useValue({
        getOrThrow: (key: string) => {
          if (key === 'JWT_SECRET')
            return 'a-test-secret-at-least-32-characters';
          if (key === 'NODE_ENV') return nodeEnv;
          if (key === 'CHATWOOT_HMAC_KEY') return 'test-inbox-key';
          throw new Error(`Unexpected config key: ${key}`);
        },
      })
      .overrideProvider(PrismaService)
      .useValue({
        user: {
          findUnique: ({
            where,
            select,
          }: {
            where: { email?: string; id?: number };
            select: Record<string, boolean>;
          }) => {
            const id =
              where.email === 'client2@test.local' || where.id === 2 ? 2 : 1;
            if (
              !exists ||
              (where.email !== undefined &&
                ![
                  'user@test.local',
                  'client1@test.local',
                  'client2@test.local',
                ].includes(where.email)) ||
              (where.id !== undefined && ![1, 2].includes(where.id))
            ) {
              return Promise.resolve(null);
            }
            const user = {
              id,
              role,
              passwordHash,
              email: `client${id}@test.local`,
              name: `Client ${id}`,
              chatEnabled: id === 1 && chatEnabled,
              createdAt: new Date('2026-01-01T00:00:00Z'),
            };
            return Promise.resolve(
              Object.fromEntries(
                Object.entries(user).filter(([field]) => select[field]),
              ),
            );
          },
        },
      })
      .compile();
    const application: INestApplication<App> = module.createNestApplication();
    application.use(cookieParser());
    await application.init();
    return application;
  }

  beforeAll(async () => {
    passwordHash = await bcrypt.hash('test1234', 4);
    app = await createApp('test');
  });

  beforeEach(() => {
    role = UserRole.client;
    exists = true;
    chatEnabled = true;
  });

  afterAll(async () => {
    await app.close();
  });

  it('sets an httpOnly cookie, authenticates it, and clears it on logout', async () => {
    const agent = request.agent(app.getHttpServer());
    const login = await agent
      .post('/auth/login')
      .send({ email: 'user@test.local', password: 'test1234' })
      .expect(200);
    const cookies = login.get('set-cookie');
    expect(cookies).toBeDefined();
    expect(cookies?.[0]).toMatch(/HttpOnly/i);
    expect(cookies?.[0]).toMatch(/SameSite=Lax/i);
    expect(login.body).toEqual({ message: 'Logged in' });
    await agent.get('/test/authenticated').expect(200);
    const logout = await agent.post('/auth/logout').expect(204);
    expect(logout.get('set-cookie')?.[0]).toMatch(/Expires=Thu, 01 Jan 1970/i);
    await agent.get('/test/authenticated').expect(401);
  });

  it('rejects invalid credentials and malformed input', async () => {
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'user@test.local', password: 'wrong' })
      .expect(401);
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'missing@test.local', password: 'wrong' })
      .expect(401);
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'not-an-email', password: 1 })
      .expect(400);
    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'user@test.local', password: 'test1234' + 'x'.repeat(65) })
      .expect(401);
  });

  it('sets Secure on production cookies', async () => {
    const productionApp = await createApp('production');
    try {
      const login = await request(productionApp.getHttpServer())
        .post('/auth/login')
        .send({ email: 'user@test.local', password: 'test1234' })
        .expect(200);
      expect(login.get('set-cookie')?.[0]).toMatch(/; Secure(?:;|$)/i);
      const logout = await request(productionApp.getHttpServer())
        .post('/auth/logout')
        .expect(204);
      expect(logout.get('set-cookie')?.[0]).toMatch(/; Secure(?:;|$)/i);
    } finally {
      await productionApp.close();
    }
  });

  it('rejects absent, invalid and expired tokens', async () => {
    await request(app.getHttpServer()).get('/test/authenticated').expect(401);
    await request(app.getHttpServer()).get('/test/admin').expect(401);
    await request(app.getHttpServer())
      .get('/test/authenticated')
      .set('Cookie', 'session=invalid')
      .expect(401);
    const token = await app
      .get(JwtService)
      .signAsync({ sub: '1' }, { expiresIn: -1 });
    await request(app.getHttpServer())
      .get('/test/authenticated')
      .set('Cookie', `session=${token}`)
      .expect(401);
  });

  it('checks current database role and rejects deleted users', async () => {
    const agent = request.agent(app.getHttpServer());
    await agent
      .post('/auth/login')
      .send({ email: 'user@test.local', password: 'test1234' })
      .expect(200);
    await agent.get('/test/admin').expect(403);
    role = UserRole.admin;
    await agent.get('/test/admin').expect(200);
    exists = false;
    await agent.get('/test/authenticated').expect(401);
    await agent.get('/test/admin').expect(401);
  });

  it.each([
    ['client1@test.local', true],
    ['client2@test.local', false],
  ])('returns the correct /me profile for %s', async (email, enabled) => {
    const agent = request.agent(app.getHttpServer());
    await agent
      .post('/auth/login')
      .send({ email, password: 'test1234', trustPC: false })
      .expect(200);
    const response = await agent.get('/me').expect(200);
    expect(response.headers['cache-control']).toBe('no-store');
    expect(response.body).toEqual({
      id: enabled ? 1 : 2,
      email,
      name: enabled ? 'Client 1' : 'Client 2',
      role: 'client',
      chatEnabled: enabled,
      createdAt: '2026-01-01T00:00:00.000Z',
      ...(enabled
        ? {
            chatwootIdentifier: '1',
            chatwootHash: createHmac('sha256', 'test-inbox-key')
              .update('1')
              .digest('hex'),
          }
        : {}),
    });
    expect(response.body).not.toHaveProperty('passwordHash');
    expect(response.body).not.toHaveProperty('CHATWOOT_HMAC_KEY');
    if (enabled) {
      expect(response.body.chatwootHash).toMatch(/^[a-f0-9]{64}$/);
      chatEnabled = false;
      const disabled = await agent.get('/me').expect(200);
      expect(disabled.body.chatEnabled).toBe(false);
      expect(disabled.body).not.toHaveProperty('chatwootHash');
      expect(disabled.body).not.toHaveProperty('chatwootIdentifier');
    } else {
      expect(response.body).not.toHaveProperty('chatwootHash');
      expect(response.body).not.toHaveProperty('chatwootIdentifier');
    }
    exists = false;
    await agent.get('/me').expect(401);
  });

  it('requires a valid session for /me', async () => {
    await request(app.getHttpServer()).get('/me').expect(401);
    await request(app.getHttpServer())
      .get('/me')
      .set('Cookie', 'session=invalid')
      .expect(401);
  });
});
