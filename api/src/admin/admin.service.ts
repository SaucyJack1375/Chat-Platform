import {
  BadGatewayException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import { PlatformService } from './platform.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly platform: PlatformService,
    private readonly config: ConfigService,
  ) {}

  async createAgent(ownerId: number, userId: number) {
    const owner = await this.prisma.user.findUnique({ where: { id: ownerId } });
    const allowed = this.config.get<string>('ADMIN_OWNER_EMAIL');
    if (!allowed || owner?.role !== 'admin' || owner.email !== allowed) {
      throw new ForbiddenException(
        'Only the configured owner can provision agents',
      );
    }
    const accountId = this.accountId();
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    if (user.role !== 'admin')
      throw new BadRequestException('Only admins can become agents');

    let chatwootUserId = user.chatwootUserId;
    if (!chatwootUserId) {
      const created = await this.platform.request('/users', 'POST', {
        name: user.name,
        email: user.email,
        password: `${randomBytes(32).toString('hex')}Aa1!`,
      });
      if (
        !created ||
        typeof created !== 'object' ||
        !('id' in created) ||
        typeof created.id !== 'number' ||
        !Number.isSafeInteger(created.id) ||
        created.id <= 0
      ) {
        throw new BadGatewayException('Chatwoot returned an invalid user');
      }
      chatwootUserId = created.id;
      // Persist before adding membership so a retry can finish partial provisioning.
      await this.prisma.user.update({
        where: { id: userId },
        data: { chatwootUserId },
      });
    }
    await this.platform.request(
      `/accounts/${accountId}/account_users`,
      'POST',
      {
        user_id: chatwootUserId,
        role: 'agent',
      },
    );
    return { userId, chatwootUserId };
  }

  async sso(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || user.role !== 'admin') throw new ForbiddenException();
    if (!user.chatwootUserId) {
      throw new ConflictException(
        'Ask the owner to provision your Chatwoot agent first',
      );
    }
    const result = await this.platform.request(
      `/users/${user.chatwootUserId}/login`,
    );
    if (
      !result ||
      typeof result !== 'object' ||
      !('url' in result) ||
      typeof result.url !== 'string'
    ) {
      throw new BadGatewayException(
        'Chatwoot returned an invalid SSO response',
      );
    }
    let url: URL;
    try {
      url = new URL(result.url);
    } catch {
      throw new BadGatewayException('Chatwoot returned an invalid SSO URL');
    }
    const publicUrl = new URL(
      this.config.getOrThrow<string>('CHATWOOT_PUBLIC_URL'),
    );
    if (
      url.origin !== publicUrl.origin ||
      url.pathname !== '/app/login' ||
      !url.searchParams.get('sso_auth_token') ||
      url.username ||
      url.password
    ) {
      throw new BadGatewayException(
        'Chatwoot SSO URL does not match CHATWOOT_PUBLIC_URL',
      );
    }
    return { url: url.toString() };
  }

  listUsers() {
    return this.prisma.user.findMany({
      where: { role: 'client' },
      select: { id: true, name: true, email: true, chatEnabled: true },
      orderBy: { id: 'asc' },
    });
  }

  async setChatEnabled(id: number, chatEnabled: boolean) {
    const result = await this.prisma.user.updateMany({
      where: { id, role: 'client' },
      data: { chatEnabled },
    });
    if (!result.count) throw new NotFoundException('Client not found');
    return { id, chatEnabled };
  }

  private accountId(): number {
    const id = this.config.get<number>('CHATWOOT_ACCOUNT_ID');
    if (!id)
      throw new ServiceUnavailableException(
        'CHATWOOT_ACCOUNT_ID is not configured',
      );
    return id;
  }
}
