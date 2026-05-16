import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PrismaService } from '../prisma.service';
import { NotificationService } from '../notification/notification.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private prisma: PrismaService,
    private notificationService: NotificationService,
  ) {}

  async handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      await client.join(userId);
      console.log(`User ${userId} joined room ${userId}`);
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('sendPrivateMessage')
  async handlePrivateMessage(
    @MessageBody() data: { content: string; senderId: string; receiverId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const message = await this.prisma.message.create({
      data: {
        content: data.content,
        senderId: data.senderId,
        receiverId: data.receiverId,
        type: 'PRIVATE',
      },
      include: { sender: true },
    });

    // Send to receiver and sender
    console.log(`Emitting message to room ${data.receiverId} and ${data.senderId}`);
    this.server.to(data.receiverId).emit('newPrivateMessage', message);
    this.server.to(data.senderId).emit('newPrivateMessage', message);

    // Create notification for receiver
    await this.notificationService.createNotification(
      data.receiverId,
      `Nouveau message de ${message.sender.firstName}`,
      'MESSAGE',
    );

    return message;
  }

  @SubscribeMessage('sendGroupMessage')
  async handleGroupMessage(
    @MessageBody() data: { content: string; senderId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const message = await this.prisma.message.create({
      data: {
        content: data.content,
        senderId: data.senderId,
        type: 'GROUP',
      },
      include: { sender: true },
    });

    // Broadcast to all moderators/admins
    this.server.emit('newGroupMessage', message);

    return message;
  }

  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() data: { senderId: string; receiverId?: string; isTyping: boolean; type: 'PRIVATE' | 'GROUP' },
  ) {
    if (data.type === 'PRIVATE' && data.receiverId) {
      this.server.to(data.receiverId).emit('userTyping', data);
    } else {
      this.server.emit('userTyping', data);
    }
  }
}
