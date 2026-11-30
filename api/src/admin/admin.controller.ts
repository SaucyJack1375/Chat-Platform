import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import type { AuthenticatedRequest } from '../auth/auth.types';
import { AdminService } from './admin.service';
import { ChatEnabledDto, CreateAgentDto } from './dto/admin.dto';

@Controller('admin')
@UseGuards(AdminGuard)
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Post('agents')
  @HttpCode(200)
  createAgent(
    @Req() request: AuthenticatedRequest,
    @Body() dto: CreateAgentDto,
  ) {
    if (!request.user) throw new UnauthorizedException();
    return this.admin.createAgent(request.user.id, dto.userId);
  }

  @Get('chat-sso')
  @Header('Cache-Control', 'no-store')
  @Header('Pragma', 'no-cache')
  sso(@Req() request: AuthenticatedRequest) {
    if (!request.user) throw new UnauthorizedException();
    return this.admin.sso(request.user.id);
  }

  @Get('users')
  @Header('Cache-Control', 'no-store')
  users() {
    return this.admin.listUsers();
  }

  @Patch('users/:id/chat-enabled')
  setChatEnabled(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ChatEnabledDto,
  ) {
    return this.admin.setChatEnabled(id, dto.chatEnabled);
  }
}
