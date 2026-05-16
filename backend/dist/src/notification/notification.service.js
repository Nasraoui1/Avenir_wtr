"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const rxjs_1 = require("rxjs");
let NotificationService = class NotificationService {
    prisma;
    notificationSubject = new rxjs_1.Subject();
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createNotification(userId, content, type) {
        const notification = await this.prisma.notification.create({
            data: { userId, content, type },
        });
        this.notificationSubject.next({ userId, data: notification });
        return notification;
    }
    async findAllForUser(userId) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
    getNotificationStream(userId) {
        return this.notificationSubject.asObservable().pipe((0, rxjs_1.filter)((event) => event.userId === userId), (0, rxjs_1.map)((event) => ({ data: event.data })));
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NotificationService);
//# sourceMappingURL=notification.service.js.map