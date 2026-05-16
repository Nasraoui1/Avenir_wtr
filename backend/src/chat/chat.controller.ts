import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Get('private/:otherId')
  async getPrivate(@Param('otherId') otherId: string, @Request() req: any) {
    return this.chatService.getPrivateMessages(req.user.userId, otherId);
  }

  @Get('group')
  async getGroup() {
    return this.chatService.getGroupMessages();
  }
}


