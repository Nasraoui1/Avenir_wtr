import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Subject } from 'rxjs';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class NewsService {
  private newsSubject = new Subject<any>();

  constructor(
    private prisma: PrismaService,
    private notificationService: NotificationService,
  ) {}

  async createNews(data: { title: string; content: string; authorId: string }) {
    const news = await this.prisma.news.create({
      data,
      include: { author: true },
    });

    this.newsSubject.next({ data: news });

    return news;
  }

  async findAll() {
    return this.prisma.news.findMany({
      orderBy: { createdAt: 'desc' },
      include: { author: true },
    });
  }

  getNewsStream() {
    return this.newsSubject.asObservable();
  }
}


