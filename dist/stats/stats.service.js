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
exports.StatsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma/prisma.service");
let StatsService = class StatsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async topScorers(teamId, competitionId, year) {
        const dateFilter = year
            ? {
                date: {
                    gte: new Date(Date.UTC(year, 0, 1)),
                    lt: new Date(Date.UTC(year + 1, 0, 1)),
                },
            }
            : undefined;
        const grouped = await this.prisma.matchEvent.groupBy({
            by: ['scorerId'],
            where: {
                type: { in: ['goal', 'assist'] },
                scorerId: { not: null },
                match: { teamId, competitionId: competitionId ?? undefined, ...dateFilter },
            },
            _count: { scorerId: true },
            orderBy: { _count: { scorerId: 'desc' } },
        });
        const ids = grouped.map((g) => g.scorerId).filter(Boolean);
        const players = await this.prisma.player.findMany({ where: { id: { in: ids } }, select: { id: true, name: true, nickname: true } });
        const nameMap = new Map(players.map((p) => [p.id, { name: p.name, nickname: p.nickname }]));
        return grouped.map((g) => ({
            playerId: g.scorerId,
            playerName: nameMap.get(g.scorerId ?? '')?.name ?? 'Jogador',
            playerNickname: nameMap.get(g.scorerId ?? '')?.nickname ?? null,
            goals: g._count.scorerId,
        }));
    }
    async topAssists(teamId, competitionId, year) {
        const dateFilter = year
            ? {
                date: {
                    gte: new Date(Date.UTC(year, 0, 1)),
                    lt: new Date(Date.UTC(year + 1, 0, 1)),
                },
            }
            : undefined;
        const grouped = await this.prisma.matchEvent.groupBy({
            by: ['assistId'],
            where: {
                type: 'assist',
                assistId: { not: null },
                match: { teamId, competitionId: competitionId ?? undefined, ...dateFilter },
            },
            _count: { assistId: true },
            orderBy: { _count: { assistId: 'desc' } },
        });
        const ids = grouped.map((g) => g.assistId).filter(Boolean);
        const players = await this.prisma.player.findMany({ where: { id: { in: ids } }, select: { id: true, name: true, nickname: true } });
        const nameMap = new Map(players.map((p) => [p.id, { name: p.name, nickname: p.nickname }]));
        return grouped.map((g) => ({
            playerId: g.assistId,
            playerName: nameMap.get(g.assistId ?? '')?.name ?? 'Jogador',
            playerNickname: nameMap.get(g.assistId ?? '')?.nickname ?? null,
            assists: g._count.assistId,
        }));
    }
    async cards(teamId, competitionId, year) {
        const dateFilter = year
            ? {
                date: {
                    gte: new Date(Date.UTC(year, 0, 1)),
                    lt: new Date(Date.UTC(year + 1, 0, 1)),
                },
            }
            : undefined;
        const grouped = await this.prisma.matchEvent.groupBy({
            by: ['playerId', 'type'],
            where: {
                type: { in: ['yellow', 'red'] },
                playerId: { not: null },
                match: { teamId, competitionId: competitionId ?? undefined, ...dateFilter },
            },
            _count: { playerId: true },
        });
        const ids = grouped.map((g) => g.playerId).filter(Boolean);
        const players = await this.prisma.player.findMany({ where: { id: { in: ids } }, select: { id: true, name: true, nickname: true } });
        const nameMap = new Map(players.map((p) => [p.id, { name: p.name, nickname: p.nickname }]));
        return grouped.map((g) => ({
            playerId: g.playerId,
            playerName: nameMap.get(g.playerId ?? '')?.name ?? 'Jogador',
            playerNickname: nameMap.get(g.playerId ?? '')?.nickname ?? null,
            type: g.type,
            count: g._count.playerId,
        }));
    }
    playerDetail(playerId) {
        return this.prisma.player.findUnique({
            where: { id: playerId },
            include: {
                lineups: true,
                attendance: true,
                events: true,
                goals: true,
                assists: true,
            },
        });
    }
    async teamOverview(teamId, competitionId) {
        const matches = await this.prisma.match.findMany({
            where: { teamId, competitionId: competitionId ?? undefined },
            select: { scoreFor: true, scoreAgainst: true },
        });
        const totals = matches.reduce((acc, m) => {
            const gf = m.scoreFor ?? 0;
            const ga = m.scoreAgainst ?? 0;
            acc.gf += gf;
            acc.ga += ga;
            if (m.scoreFor == null || m.scoreAgainst == null)
                return acc;
            if (gf > ga)
                acc.wins += 1;
            else if (gf === ga)
                acc.draws += 1;
            else
                acc.losses += 1;
            return acc;
        }, { wins: 0, draws: 0, losses: 0, gf: 0, ga: 0 });
        return { ...totals, matches: matches.length, gd: totals.gf - totals.ga };
    }
};
exports.StatsService = StatsService;
exports.StatsService = StatsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StatsService);
//# sourceMappingURL=stats.service.js.map