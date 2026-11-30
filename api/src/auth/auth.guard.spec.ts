import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  const verifyAsync = jest.fn();
  const findUnique = jest.fn();
  let guard: AuthGuard;

  const context = {
    switchToHttp: () => ({
      getRequest: () => ({ cookies: { session: 'signed-token' } }),
    }),
  } as ExecutionContext;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        AuthGuard,
        { provide: JwtService, useValue: { verifyAsync } },
        { provide: PrismaService, useValue: { user: { findUnique } } },
      ],
    }).compile();
    guard = module.get(AuthGuard);
  });

  it('rejects signed tokens without an expiration', async () => {
    verifyAsync.mockResolvedValue({ sub: '1' });
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
    expect(findUnique).not.toHaveBeenCalled();
  });

  it('propagates database failures instead of reporting invalid credentials', async () => {
    verifyAsync.mockResolvedValue({ sub: '1', exp: 9999999999 });
    const error = new Error('Database unavailable');
    findUnique.mockRejectedValue(error);
    await expect(guard.canActivate(context)).rejects.toBe(error);
  });
});
