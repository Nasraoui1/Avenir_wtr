import { Controller, Post, Body, Get, Sse, UseGuards, Request } from '@nestjs/common';
import { NewsService } from './news.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Observable } from 'rxjs';

@Controller('news')
export class NewsController {
  constructor(private newsService: NewsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() body: any, @Request() req: any) {

    if (req.user.role === 'USER') {
      throw new Error('Unauthorized');
    }
    return this.newsService.createNews({
      ...body,
      authorId: req.user.userId,
    });
  }

  @Get()
  async findAll() {
    return this.newsService.findAll();
  }

  @Sse('stream')
  stream(): Observable<any> {
    return this.newsService.getNewsStream();
  }
}


