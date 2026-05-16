import { ChatService } from './chat.service';
export declare class ChatController {
    private chatService;
    constructor(chatService: ChatService);
    getPrivate(otherId: string, req: any): Promise<({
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
    getGroup(): Promise<({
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
