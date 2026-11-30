import {
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { UserRole } from '../../generated/prisma/index.js';
import { AdminGuard } from './admin.guard';
import { AuthGuard } from './auth.guard';

describe('AdminGuard', () => {
  const authenticate = jest.fn();
  let guard: AdminGuard;
  const context = {
    switchToHttp: () => ({
      getRequest: () => ({ user: { id: 1, role: UserRole.client } }),
    }),
  } as ExecutionContext;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        AdminGuard,
        { provide: AuthGuard, useValue: { canActivate: authenticate } },
      ],
    }).compile();
    guard = module.get(AdminGuard);
  });

  it('rejects unauthenticated requests', async () => {
    authenticate.mockRejectedValue(new UnauthorizedException());
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('forbids authenticated clients', async () => {
    authenticate.mockResolvedValue(true);
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      ForbiddenException,
    );
  });
});
