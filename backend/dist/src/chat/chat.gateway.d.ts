import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PrismaService } from '../prisma.service';
import { NotificationService } from '../notification/notification.service';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private prisma;
    private notificationService;
    server: Server;
    constructor(prisma: PrismaService, notificationService: NotificationService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): void;
    handlePrivateMessage(data: {
        content: string;
        senderId: string;
        receiverId: string;
    }, client: Socket): Promise<{
        sender: {
            id: string;
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            role: import(".prisma/client").$Enums.Role;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        content: string;
        type: import(".prisma/client").$Enums.MessageType;
        senderId: string;
        receiverId: string | null;
    }>;
    handleGroupMessage(data: {
        content: string;
        senderId: string;
    }, client: Socket): Promise<{
        sender: {
            id: string;
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            role: import(".prisma/client").$Enums.Role;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        createdAt: Date;
        content: string;
        type: import(".prisma/client").$Enums.MessageType;
        senderId: string;
        receiverId: string | null;
    }>;
    handleTyping(data: {
        senderId: string;
        receiverId?: string;
        isTyping: boolean;
        type: 'PRIVATE' | 'GROUP';
    }): void;
}
