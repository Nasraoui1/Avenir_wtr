import { Controller, Get, Sse, UseGuards, Request, Param } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Observable } from 'rxjs';

@Controller('notifications')
export class NotificationController {
  constructor(private notificationService: NotificationService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Request() req: any) {
    return this.notificationService.findAllForUser(req.user.userId);
  }

  @Sse('stream/:userId')
  stream(@Param('userId') userId: string): Observable<any> {
    return this.notificationService.getNotificationStream(userId);
  }
}


