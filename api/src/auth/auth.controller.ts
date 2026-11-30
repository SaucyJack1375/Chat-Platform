import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { CookieOptions, Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

const SESSION_COOKIE = 'session';
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;
const SESSION_DURATION_MS_TRUSTED = 30 * 24 * 60 * 60 * 1000; // 30 days for trusted PCs  

@Controller('auth')
export class AuthController {
  private readonly cookieOptions: CookieOptions;

  constructor(
    private readonly auth: AuthService,
    config: ConfigService,
  ) {
    this.cookieOptions = {
      httpOnly: true,
      secure: config.getOrThrow<string>('NODE_ENV') === 'production',
      sameSite: 'lax',
      path: '/',
    };
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body() credentials: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<{ message: string }> {
    const token = await this.auth.login(credentials);
    response.cookie(SESSION_COOKIE, token, {
      ...this.cookieOptions,
      // Set maxAge based on whether the PC is trusted
      maxAge: credentials.trustPC ? SESSION_DURATION_MS_TRUSTED : SESSION_DURATION_MS,
      // if trustPC , maxAge: SESSION_DURATION_MS_TRUSTED,
    });
    return { message: 'Logged in' };
  }

  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) response: Response): void {
    response.clearCookie(SESSION_COOKIE, this.cookieOptions);
  }
}
