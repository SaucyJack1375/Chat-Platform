import { Controller, Get, INestApplication, UseGuards } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { App } from 'supertest/types';
import { UserRole } from '../generated/prisma/index.js';
import { AdminGuard } from '../src/auth/admin.guard';
import { AuthGuard } from '../src/auth/auth.guard';
import { AuthModule } from '../src/auth/auth.module';
import { PrismaService } from '../src/prisma/prisma.service';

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

  async function createApp(nodeEnv: string): Promise<INestApplication<App>> {
    const module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }),
        AuthModule,
      ],
      controllers: [TestController],
    })
      .overrideProvider(ConfigService)
      .useValue({
        getOrThrow: (key: string) => {
          if (key === 'JWT_SECRET')
            return 'a-test-secret-at-least-32-characters';
          if (key === 'NODE_ENV') return nodeEnv;
          throw new Error(`Unexpected config key: ${key}`);
        },
      })
      .overrideProvider(PrismaService)
      .useValue({
        user: {
          findUnique: ({ where }: { where: { email?: string; id?: number } }) =>
            Promise.resolve(
              exists && (where.email === 'user@test.local' || where.id === 1)
                ? { id: 1, role, passwordHash }
                : null,
            ),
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
});
