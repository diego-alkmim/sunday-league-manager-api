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
exports.MatchesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma/prisma.service");
let MatchesService = class MatchesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(teamId, year, take = 10, skip = 0) {
        const where = {};
        if (teamId)
            where.teamId = teamId;
        if (year) {
            const start = new Date(Date.UTC(year, 0, 1));
            const end = new Date(Date.UTC(year + 1, 0, 1));
            where.date = { gte: start, lt: end };
        }
        return this.prisma.match.findMany({
            where,
            orderBy: { date: 'desc' },
            take,
            skip,
            include: { competition: true },
        });
    }
    async findOne(id, teamId) {
        await this.assertOwnership(id, teamId);
        return this.prisma.match.findUnique({
            where: { id },
            include: {
                competition: true,
                events: {
                    include: { scorer: true, assist: true, player: true },
                },
                attendance: true,
                lineups: { include: { player: true } },
            },
        });
    }
    create(dto) {
        if (!dto.teamId)
            throw new common_1.ForbiddenException('Team not provided');
        return this.prisma.match.create({
            data: {
                ...dto,
                date: new Date(dto.date),
            },
        });
    }
    async update(id, dto, teamId) {
        await this.assertOwnership(id, teamId);
        return this.prisma.match.update({
            where: { id },
            data: {
                ...dto,
                date: dto.date ? new Date(dto.date) : undefined,
            },
        });
    }
    async delete(id, teamId) {
        await this.assertOwnership(id, teamId);
        return this.prisma.$transaction(async (tx) => {
            await tx.matchEvent.deleteMany({ where: { matchId: id } });
            await tx.lineupEntry.deleteMany({ where: { matchId: id } });
            await tx.playerAvailability.deleteMany({ where: { matchId: id } });
            return tx.match.delete({ where: { id } });
        });
    }
    async setLineup(matchId, dto, teamId) {
        await this.assertOwnership(matchId, teamId);
        const ops = dto.entries.map((entry) => this.prisma.lineupEntry.upsert({
            where: { matchId_playerId: { matchId, playerId: entry.playerId } },
            update: { role: entry.role, inMinute: entry.inMinute, outMinute: entry.outMinute },
            create: { matchId, playerId: entry.playerId, role: entry.role, inMinute: entry.inMinute, outMinute: entry.outMinute },
        }));
        await this.prisma.$transaction(ops);
        return this.prisma.lineupEntry.findMany({
            where: { matchId },
            include: { player: true },
            orderBy: [{ role: 'asc' }, { player: { name: 'asc' } }],
        });
    }
    async getLineup(matchId, teamId) {
        await this.assertOwnership(matchId, teamId);
        return this.prisma.lineupEntry.findMany({
            where: { matchId },
            include: { player: true },
            orderBy: [{ role: 'asc' }, { player: { name: 'asc' } }],
        });
    }
    async assertOwnership(matchId, teamId) {
        if (!teamId)
            throw new common_1.ForbiddenException('Team not provided');
        const match = await this.prisma.match.findUnique({ where: { id: matchId } });
        if (!match)
            throw new common_1.NotFoundException('Match not found');
        if (match.teamId !== teamId)
            throw new common_1.ForbiddenException('Not allowed');
    }
};
exports.MatchesService = MatchesService;
exports.MatchesService = MatchesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MatchesService);
//# sourceMappingURL=matches.service.js.map