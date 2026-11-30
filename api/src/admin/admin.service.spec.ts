import {
  BadGatewayException,
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { AdminService } from './admin.service';
import { PlatformService } from './platform.service';

describe('AdminService', () => {
  const owner = {
    id: 3,
    role: 'admin',
    email: 'admin@test.local',
    name: 'Admin',
    chatwootUserId: null,
  };
  const prisma = {
    user: {
      findUnique: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
      findMany: jest.fn(),
    },
  };
  const platform = { request: jest.fn() };
  let service: AdminService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        AdminService,
        { provide: PrismaService, useValue: prisma },
        { provide: PlatformService, useValue: platform },
        {
          provide: ConfigService,
          useValue: {
            get: (key: string) =>
              key === 'ADMIN_OWNER_EMAIL' ? owner.email : 2,
            getOrThrow: () => 'http://localhost:3000',
          },
        },
      ],
    }).compile();
    service = module.get(AdminService);
  });

  it('rejects non-owner admins without calling Chatwoot', async () => {
    prisma.user.findUnique.mockResolvedValue({
      ...owner,
      email: 'other@test.local',
    });
    await expect(service.createAgent(4, 3)).rejects.toBeInstanceOf(
      ForbiddenException,
    );
    expect(platform.request).not.toHaveBeenCalled();
  });

  it('does not provision clients', async () => {
    prisma.user.findUnique
      .mockResolvedValueOnce(owner)
      .mockResolvedValueOnce({ role: 'client' });
    await expect(service.createAgent(3, 1)).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(platform.request).not.toHaveBeenCalled();
  });

  it('keeps the remote ID after a membership failure and retries membership', async () => {
    prisma.user.findUnique.mockResolvedValue(owner);
    platform.request
      .mockResolvedValueOnce({ id: 7 })
      .mockRejectedValueOnce(new BadGatewayException());
    await expect(service.createAgent(3, 3)).rejects.toBeInstanceOf(
      BadGatewayException,
    );
    expect(prisma.user.update).toHaveBeenCalledWith({
      where: { id: 3 },
      data: { chatwootUserId: 7 },
    });
    prisma.user.findUnique.mockResolvedValue({ ...owner, chatwootUserId: 7 });
    platform.request.mockResolvedValue({});
    await expect(service.createAgent(3, 3)).resolves.toEqual({
      userId: 3,
      chatwootUserId: 7,
    });
    expect(platform.request).toHaveBeenLastCalledWith(
      '/accounts/2/account_users',
      'POST',
      { user_id: 7, role: 'agent' },
    );
  });

  it('rejects malformed remote user IDs without saving them', async () => {
    prisma.user.findUnique.mockResolvedValue(owner);
    platform.request.mockResolvedValue({ id: '7' });
    await expect(service.createAgent(3, 3)).rejects.toBeInstanceOf(
      BadGatewayException,
    );
    expect(prisma.user.update).not.toHaveBeenCalled();
  });

  it('only accepts SSO URLs from the configured public Chatwoot origin', async () => {
    prisma.user.findUnique.mockResolvedValue({ ...owner, chatwootUserId: 7 });
    platform.request.mockResolvedValue({
      url: 'https://other.example/app/login?sso_auth_token=secret',
    });
    await expect(service.sso(3)).rejects.toBeInstanceOf(BadGatewayException);
    platform.request.mockResolvedValue({
      url: 'http://localhost:3000/app/login?sso_auth_token=test',
    });
    await expect(service.sso(3)).resolves.toEqual({
      url: 'http://localhost:3000/app/login?sso_auth_token=test',
    });
  });

  it('does not modify an admin or unknown user through the client toggle', async () => {
    prisma.user.updateMany.mockResolvedValue({ count: 0 });
    await expect(service.setChatEnabled(3, true)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(prisma.user.updateMany).toHaveBeenCalledWith({
      where: { id: 3, role: 'client' },
      data: { chatEnabled: true },
    });
  });
});
