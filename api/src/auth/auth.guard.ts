import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import type { AuthenticatedRequest } from './auth.types';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const cookies: unknown = request.cookies;
    if (
      !cookies ||
      typeof cookies !== 'object' ||
      !('session' in cookies) ||
      typeof cookies.session !== 'string'
    ) {
      throw new UnauthorizedException();
    }

    let payload: unknown;
    try {
      payload = await this.jwt.verifyAsync<object>(cookies.session, {
        algorithms: ['HS256'],
      });
    } catch (error: unknown) {
      if (
        error instanceof Error &&
        ['JsonWebTokenError', 'TokenExpiredError', 'NotBeforeError'].includes(
          error.name,
        )
      ) {
        throw new UnauthorizedException();
      }
      throw error;
    }

    if (
      !payload ||
      typeof payload !== 'object' ||
      !('sub' in payload) ||
      typeof payload.sub !== 'string' ||
      !/^[1-9]\d*$/.test(payload.sub) ||
      !Number.isSafeInteger(Number(payload.sub)) ||
      !('exp' in payload) ||
      typeof payload.exp !== 'number'
    ) {
      throw new UnauthorizedException();
    }

    const user = await this.prisma.user.findUnique({
      where: { id: Number(payload.sub) },
      select: { id: true, role: true },
    });
    if (!user) {
      throw new UnauthorizedException();
    }

    request.user = user;
    return true;
  }
}
