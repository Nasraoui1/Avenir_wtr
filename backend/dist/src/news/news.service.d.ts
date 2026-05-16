import { PrismaService } from '../prisma.service';
import { NotificationService } from '../notification/notification.service';
export declare class NewsService {
    private prisma;
    private notificationService;
    private newsSubject;
    constructor(prisma: PrismaService, notificationService: NotificationService);
    createNews(data: {
        title: string;
        content: string;
        authorId: string;
    }): Promise<{
        author: {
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
        title: string;
        content: string;
        authorId: string;
    }>;
    findAll(): Promise<({
        author: {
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
        title: string;
        content: string;
        authorId: string;
    })[]>;
    getNewsStream(): import("rxjs").Observable<any>;
}
