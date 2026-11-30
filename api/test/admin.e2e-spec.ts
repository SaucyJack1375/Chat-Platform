import { INestApplication } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { App } from 'supertest/types';
import { AdminModule } from '../src/admin/admin.module';
import { PlatformService } from '../src/admin/platform.service';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Admin endpoints (e2e)', () => {
  let app: INestApplication<App>;
  let adminCookie: string;
  let clientCookie: string;
  let otherAdminCookie: string;
  const platform = { request: jest.fn() };
  const prisma = {
    user: {
      findUnique: jest.fn(({ where }: { where: { id: number } }) =>
        Promise.resolve({
          id: where.id,
          role: where.id === 1 ? 'client' : 'admin',
          email: where.id === 3 ? 'admin@test.local' : 'other@test.local',
          chatwootUserId: 7,
        }),
      ),
      findMany: jest.fn(() =>
        Promise.resolve([
          {
            id: 1,
            name: 'Client',
            email: 'client@test.local',
            chatEnabled: false,
          },
        ]),
      ),
      updateMany: jest.fn(({ where }: { where: { id: number } }) =>
        Promise.resolve({ count: where.id === 1 ? 1 : 0 }),
      ),
    },
  };
  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }),
        AdminModule,
      ],
    })
      .overrideProvider(ConfigService)
      .useValue({
        get: (key: string) =>
          key === 'ADMIN_OWNER_EMAIL' ? 'admin@test.local' : 2,
        getOrThrow: (key: string) =>
          key === 'JWT_SECRET'
            ? 'test-secret-at-least-thirty-two-characters'
            : 'http://localhost:3000',
      })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .overrideProvider(PlatformService)
      .useValue(platform)
      .compile();
    app = module.createNestApplication();
    app.use(cookieParser());
    await app.init();
    const jwt = module.get(JwtService);
    adminCookie = `session=${jwt.sign({ sub: '3' })}`;
    otherAdminCookie = `session=${jwt.sign({ sub: '4' })}`;
    clientCookie = `session=${jwt.sign({ sub: '1' })}`;
  });
  afterAll(async () => {
    await app.close();
  });
  beforeEach(() => {
    platform.request.mockReset();
    platform.request.mockResolvedValue({
      url: 'http://localhost:3000/app/login?sso_auth_token=test',
    });
  });

  it('requires an admin session on every admin route', async () => {
    for (const cookie of ['', clientCookie]) {
      const expected = cookie ? 403 : 401;
      await request(app.getHttpServer())
        .get('/admin/users')
        .set('Cookie', cookie)
        .expect(expected);
      await request(app.getHttpServer())
        .get('/admin/chat-sso')
        .set('Cookie', cookie)
        .expect(expected);
      await request(app.getHttpServer())
        .post('/admin/agents')
        .set('Cookie', cookie)
        .send({ userId: 3 })
        .expect(expected);
      await request(app.getHttpServer())
        .patch('/admin/users/1/chat-enabled')
        .set('Cookie', cookie)
        .send({ chatEnabled: true })
        .expect(expected);
    }
    expect(platform.request).not.toHaveBeenCalled();
  });

  it('requires the owner even when provisioning an existing agent', async () => {
    await request(app.getHttpServer())
      .post('/admin/agents')
      .set('Cookie', otherAdminCookie)
      .send({ userId: 3 })
      .expect(403);
    expect(platform.request).not.toHaveBeenCalled();
  });

  it('returns a fresh SSO result with no-store headers', async () => {
    await request(app.getHttpServer())
      .get('/admin/chat-sso')
      .set('Cookie', adminCookie)
      .expect('Cache-Control', 'no-store')
      .expect(200)
      .expect({ url: 'http://localhost:3000/app/login?sso_auth_token=test' });
    expect(platform.request).toHaveBeenCalledWith('/users/7/login');
  });

  it('validates IDs and strict booleans and only modifies clients', async () => {
    await request(app.getHttpServer())
      .patch('/admin/users/1/chat-enabled')
      .set('Cookie', adminCookie)
      .send({ chatEnabled: 'false' })
      .expect(400);
    await request(app.getHttpServer())
      .patch('/admin/users/no/chat-enabled')
      .set('Cookie', adminCookie)
      .send({ chatEnabled: true })
      .expect(400);
    await request(app.getHttpServer())
      .post('/admin/agents')
      .set('Cookie', adminCookie)
      .send({ userId: '3' })
      .expect(400);
    await request(app.getHttpServer())
      .patch('/admin/users/3/chat-enabled')
      .set('Cookie', adminCookie)
      .send({ chatEnabled: true })
      .expect(404);
    await request(app.getHttpServer())
      .patch('/admin/users/1/chat-enabled')
      .set('Cookie', adminCookie)
      .send({ chatEnabled: false, role: 'admin' })
      .expect(200)
      .expect({ id: 1, chatEnabled: false });
  });
});
