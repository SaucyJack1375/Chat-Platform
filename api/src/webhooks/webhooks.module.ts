import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ChatModule } from '../chat/chat.module';
import { MailModule } from '../mail/mail.module';
import { WebhookGuard } from './webhook.guard';
import { WebhooksController } from './webhooks.controller';
import { WebhooksService } from './webhooks.service';

@Module({
  imports: [AuthModule, ChatModule, MailModule],
  controllers: [WebhooksController],
  providers: [WebhookGuard, WebhooksService],
})
export class WebhooksModule {}
