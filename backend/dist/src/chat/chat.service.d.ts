import { PrismaService } from '../prisma.service';
export declare class ChatService {
    private prisma;
    constructor(prisma: PrismaService);
    getPrivateMessages(userId1: string, userId2: string): Promise<({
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
    })[]>;
    getGroupMessages(): Promise<({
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
    })[]>;
}
