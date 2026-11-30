import {
  BadGatewayException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PlatformService {
  private readonly logger = new Logger(PlatformService.name);

  constructor(private readonly config: ConfigService) {}

  async request(path: string, method = 'GET', body?: object): Promise<unknown> {
    const token = this.config.get<string>('CHATWOOT_PLATFORM_TOKEN');
    if (!token) {
      throw new ServiceUnavailableException(
        'Chatwoot Platform App is not configured',
      );
    }
    let response: Response;
    try {
      response = await fetch(
        `${this.config.getOrThrow<string>('CHATWOOT_URL').replace(/\/$/, '')}/platform/api/v1${path}`,
        {
          method,
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: body ? JSON.stringify(body) : undefined,
          signal: AbortSignal.timeout(10000),
          redirect: 'error',
        },
      );
    } catch (error: unknown) {
      if (
        error instanceof TypeError ||
        (error instanceof Error &&
          ['TimeoutError', 'AbortError'].includes(error.name))
      ) {
        this.logger.warn('Chatwoot Platform API connection failed');
        throw new BadGatewayException('Chatwoot is unavailable');
      }
      throw error;
    }
    if (!response.ok) {
      this.logger.warn(
        `Chatwoot Platform API returned HTTP ${response.status}`,
      );
      throw new BadGatewayException(
        `Chatwoot returned HTTP ${response.status}. Check the Platform App token and its account/user permissions.`,
      );
    }
    try {
      const body: unknown = JSON.parse(await response.text());
      return body;
    } catch (error: unknown) {
      if (error instanceof SyntaxError) {
        throw new BadGatewayException('Chatwoot returned an invalid response');
      }
      throw error;
    }
  }
}
