import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { MessageEventDto } from './message.dto';
import { WebhookGuard } from './webhook.guard';
import { WebhooksService } from './webhooks.service';

@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooks: WebhooksService) {}

  @Post('chatwoot')
  @HttpCode(200)
  @UseGuards(WebhookGuard)
  message(@Body() event: MessageEventDto) {
    return this.webhooks.message(event);
  }
}
