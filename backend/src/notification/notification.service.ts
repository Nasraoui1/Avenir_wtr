import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Subject, filter, map } from 'rxjs';

@Injectable()
export class NotificationService {
  private notificationSubject = new Subject<any>();

  constructor(private prisma: PrismaService) {}

  async createNotification(userId: string, content: string, type: string) {
    const notification = await this.prisma.notification.create({
      data: { userId, content, type },
    });
    this.notificationSubject.next({ userId, data: notification });
    return notification;
  }

  async findAllForUser(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  getNotificationStream(userId: string) {
    return this.notificationSubject.asObservable().pipe(
      filter((event) => event.userId === userId),
      map((event) => ({ data: event.data })),
    );
  }
}


