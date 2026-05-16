import { UserService } from './user.service';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    getStaff(): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import(".prisma/client").$Enums.Role;
    }[]>;
    getClients(req: any): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import(".prisma/client").$Enums.Role;
    }[]>;
    getMe(req: any): Promise<any>;
}
