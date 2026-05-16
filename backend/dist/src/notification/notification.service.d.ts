import { PrismaService } from '../prisma.service';
export declare class NotificationService {
    private prisma;
    private notificationSubject;
    constructor(prisma: PrismaService);
    createNotification(userId: string, content: string, type: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        type: string;
        read: boolean;
        userId: string;
    }>;
    findAllForUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        type: string;
        read: boolean;
        userId: string;
    }[]>;
    getNotificationStream(userId: string): import("rxjs").Observable<{
        data: any;
    }>;
}
