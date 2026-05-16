import { NewsService } from './news.service';
import { Observable } from 'rxjs';
export declare class NewsController {
    private newsService;
    constructor(newsService: NewsService);
    create(body: any, req: any): Promise<{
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
    stream(): Observable<any>;
}
