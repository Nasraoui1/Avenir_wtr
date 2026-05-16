import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async findAllByRole(role: 'USER' | 'MODERATOR' | 'ADMIN') {
    return this.prisma.user.findMany({
      where: { role },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
      },
    });
  }

  async findAllModeratorsAndAdmins() {
    return this.prisma.user.findMany({
      where: {
        role: { in: ['MODERATOR', 'ADMIN'] },
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
      },
    });
  }
}


