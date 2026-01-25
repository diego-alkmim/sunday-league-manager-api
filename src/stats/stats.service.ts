import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private prisma: PrismaService) {}

  async topScorers(teamId: string, competitionId?: string, year?: number) {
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
        match: {
          teamId,
          competitionId: competitionId ?? undefined,
          ...dateFilter,
        },
      },
      _count: { scorerId: true },
      orderBy: { _count: { scorerId: 'desc' } },
    });
    const ids = grouped.map((g) => g.scorerId).filter(Boolean) as string[];
    const players = await this.prisma.player.findMany({
      where: { id: { in: ids } },
      select: { id: true, name: true, nickname: true },
    });
    const nameMap = new Map(
      players.map((p) => [p.id, { name: p.name, nickname: p.nickname }]),
    );
    return grouped.map((g) => ({
      playerId: g.scorerId,
      playerName: nameMap.get(g.scorerId ?? '')?.name ?? 'Jogador',
      playerNickname: nameMap.get(g.scorerId ?? '')?.nickname ?? null,
      goals: g._count.scorerId,
    }));
  }

  async topAssists(teamId: string, competitionId?: string, year?: number) {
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
        match: {
          teamId,
          competitionId: competitionId ?? undefined,
          ...dateFilter,
        },
      },
      _count: { assistId: true },
      orderBy: { _count: { assistId: 'desc' } },
    });
    const ids = grouped.map((g) => g.assistId).filter(Boolean) as string[];
    const players = await this.prisma.player.findMany({
      where: { id: { in: ids } },
      select: { id: true, name: true, nickname: true },
    });
    const nameMap = new Map(
      players.map((p) => [p.id, { name: p.name, nickname: p.nickname }]),
    );
    return grouped.map((g) => ({
      playerId: g.assistId,
      playerName: nameMap.get(g.assistId ?? '')?.name ?? 'Jogador',
      playerNickname: nameMap.get(g.assistId ?? '')?.nickname ?? null,
      assists: g._count.assistId,
    }));
  }

  async cards(teamId: string, competitionId?: string, year?: number) {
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
        match: {
          teamId,
          competitionId: competitionId ?? undefined,
          ...dateFilter,
        },
      },
      _count: { playerId: true },
    });
    const ids = grouped.map((g) => g.playerId).filter(Boolean) as string[];
    const players = await this.prisma.player.findMany({
      where: { id: { in: ids } },
      select: { id: true, name: true, nickname: true },
    });
    const nameMap = new Map(
      players.map((p) => [p.id, { name: p.name, nickname: p.nickname }]),
    );
    return grouped.map((g) => ({
      playerId: g.playerId,
      playerName: nameMap.get(g.playerId ?? '')?.name ?? 'Jogador',
      playerNickname: nameMap.get(g.playerId ?? '')?.nickname ?? null,
      type: g.type,
      count: g._count.playerId,
    }));
  }

  playerDetail(playerId: string) {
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

  async teamOverview(teamId: string, competitionId?: string) {
    const matches = await this.prisma.match.findMany({
      where: { teamId, competitionId: competitionId ?? undefined },
      select: { scoreFor: true, scoreAgainst: true },
    });
    const totals = matches.reduce(
      (acc, m) => {
        const gf = m.scoreFor ?? 0;
        const ga = m.scoreAgainst ?? 0;
        acc.gf += gf;
        acc.ga += ga;
        if (m.scoreFor == null || m.scoreAgainst == null) return acc;
        if (gf > ga) acc.wins += 1;
        else if (gf === ga) acc.draws += 1;
        else acc.losses += 1;
        return acc;
      },
      { wins: 0, draws: 0, losses: 0, gf: 0, ga: 0 },
    );
    return { ...totals, matches: matches.length, gd: totals.gf - totals.ga };
  }
}
