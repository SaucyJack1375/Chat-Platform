import {
  CanActivate,
  ExecutionContext,
  Injectable,
  RawBodyRequest,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { Request } from 'express';

@Injectable()
export class WebhookGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext) {
    const secret = this.config.get<string>('CHATWOOT_WEBHOOK_SECRET');
    if (!secret)
      throw new ServiceUnavailableException(
        'Chatwoot webhook signing secret is not configured',
      );
    const request = context
      .switchToHttp()
      .getRequest<RawBodyRequest<Request>>();
    const timestamp = request.headers['x-chatwoot-timestamp'];
    const signature = request.headers['x-chatwoot-signature'];
    if (
      typeof timestamp !== 'string' ||
      !/^\d{10}$/.test(timestamp) ||
      Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
      typeof signature !== 'string' ||
      !/^sha256=[a-f0-9]{64}$/.test(signature) ||
      !request.rawBody
    ) {
      throw new UnauthorizedException('Invalid webhook signature or timestamp');
    }
    const expected = createHmac('sha256', secret)
      .update(`${timestamp}.`)
      .update(request.rawBody)
      .digest();
    if (!timingSafeEqual(expected, Buffer.from(signature.slice(7), 'hex'))) {
      throw new UnauthorizedException('Invalid webhook signature or timestamp');
    }
    return true;
  }
}
