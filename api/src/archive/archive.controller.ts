import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import type { AuthenticatedRequest } from '../auth/auth.types';
import { ArchiveFileDto, FileQueryDto } from './archive.dto';
import { ArchiveService } from './archive.service';

@Controller('chat')
@UseGuards(AdminGuard)
export class ArchiveController {
  constructor(private readonly archive: ArchiveService) {}
  @Get('files')
  @Header('Cache-Control', 'no-store')
  files(
    @Query(new ValidationPipe({ transform: true, whitelist: true }))
    query: FileQueryDto,
  ) {
    return this.archive.files(query.conversationId, query.page);
  }
  @Post('archive-file')
  @HttpCode(200)
  archiveFile(
    @Req() request: AuthenticatedRequest,
    @Body() dto: ArchiveFileDto,
  ) {
    if (!request.user) throw new UnauthorizedException();
    return this.archive.archive(dto, request.user.id);
  }
}
