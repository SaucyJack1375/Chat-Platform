import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatwootApiService } from './chatwoot-api.service';

@Module({
  providers: [ChatService, ChatwootApiService],
  exports: [ChatService, ChatwootApiService],
})
export class ChatModule {}
