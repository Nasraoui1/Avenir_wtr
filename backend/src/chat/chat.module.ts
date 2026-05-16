import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ChatGateway } from './chat.gateway';
import { PrismaService } from '../prisma.service';
import { NotificationService } from '../notification/notification.service';

@Module({
  providers: [ChatService, ChatGateway, PrismaService, NotificationService],
  controllers: [ChatController],
})
export class ChatModule {}
