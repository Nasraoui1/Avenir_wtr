import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private userService: UserService) {}

  @Get('staff')
  async getStaff() {
    return this.userService.findAllModeratorsAndAdmins();
  }

  @Get('clients')
  async getClients(@Request() req: any) {
    if (req.user.role === 'USER') {
      throw new Error('Unauthorized');
    }
    return this.userService.findAllByRole('USER');
  }

  @Get('me')
  async getMe(@Request() req: any) {
    return req.user;
  }
}


