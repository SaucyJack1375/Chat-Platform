import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ChatService } from '../chat/chat.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly chat: ChatService,
  ) {}

  async profile(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        chatEnabled: true,
        createdAt: true,
      },
    });
    if (!user) {
      throw new UnauthorizedException();
    }

    return user.chatEnabled
      ? { ...user, ...this.chat.identity(user.id) }
      : user;
  }
}
