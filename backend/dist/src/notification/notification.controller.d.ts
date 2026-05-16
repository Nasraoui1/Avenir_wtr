import { NotificationService } from './notification.service';
import { Observable } from 'rxjs';
export declare class NotificationController {
    private notificationService;
    constructor(notificationService: NotificationService);
    findAll(req: any): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        type: string;
        read: boolean;
        userId: string;
    }[]>;
    stream(userId: string): Observable<any>;
}
