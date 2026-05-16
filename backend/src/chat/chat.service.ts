import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async getPrivateMessages(userId1: string, userId2: string) {
    return this.prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId1, receiverId: userId2 },
          { senderId: userId2, receiverId: userId1 },
        ],
        type: 'PRIVATE',
      },
      orderBy: { createdAt: 'asc' },
      include: { sender: true },
    });
  }

  async getGroupMessages() {
    return this.prisma.message.findMany({
      where: { type: 'GROUP' },
      orderBy: { createdAt: 'asc' },
      include: { sender: true },
    });
  }
}


