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
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma/prisma.service");
let AttendanceService = class AttendanceService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(matchId, teamId) {
        await this.assertMatchOwnership(matchId, teamId);
        return this.prisma.playerAvailability.findMany({
            where: { matchId },
            include: { player: true },
            orderBy: { player: { name: 'asc' } },
        });
    }
    async set(matchId, dto, teamId) {
        await this.assertMatchOwnership(matchId, teamId);
        const operations = dto.attendances.map((entry) => this.prisma.playerAvailability.upsert({
            where: {
                matchId_playerId: { matchId, playerId: entry.playerId },
            },
            update: { status: entry.status, note: entry.note },
            create: { matchId, playerId: entry.playerId, status: entry.status, note: entry.note },
        }));
        await this.prisma.$transaction(operations);
        return this.list(matchId, teamId);
    }
    async assertMatchOwnership(matchId, teamId) {
        if (!teamId)
            throw new common_1.ForbiddenException('Team not provided');
        const match = await this.prisma.match.findUnique({ where: { id: matchId } });
        if (!match)
            throw new common_1.NotFoundException('Match not found');
        if (match.teamId !== teamId)
            throw new common_1.ForbiddenException('Not allowed');
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AttendanceService);
//# sourceMappingURL=attendance.service.js.map