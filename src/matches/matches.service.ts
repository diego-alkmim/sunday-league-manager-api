import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { SetLineupDto } from './dto/set-lineup.dto';

@Injectable()
export class MatchesService {
  constructor(private prisma: PrismaService) {}

  list(teamId?: string, year?: number, take = 10, skip = 0) {
    const where: any = {};
    if (teamId) where.teamId = teamId;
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

  async findOne(id: string, teamId?: string) {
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

  create(dto: CreateMatchDto & { teamId: string }) {
    if (!dto.teamId) throw new ForbiddenException('Team not provided');
    return this.prisma.match.create({
      data: {
        ...dto,
        date: new Date(dto.date),
      },
    });
  }

  async update(id: string, dto: UpdateMatchDto, teamId?: string) {
    await this.assertOwnership(id, teamId);
    return this.prisma.match.update({
      where: { id },
      data: {
        ...dto,
        date: dto.date ? new Date(dto.date) : undefined,
      },
    });
  }

  async delete(id: string, teamId?: string) {
    await this.assertOwnership(id, teamId);
    return this.prisma.$transaction(async (tx) => {
      await tx.matchEvent.deleteMany({ where: { matchId: id } });
      await tx.lineupEntry.deleteMany({ where: { matchId: id } });
      await tx.playerAvailability.deleteMany({ where: { matchId: id } });
      return tx.match.delete({ where: { id } });
    });
  }

  async setLineup(matchId: string, dto: SetLineupDto, teamId?: string) {
    await this.assertOwnership(matchId, teamId);
    const ops = dto.entries.map((entry) =>
      this.prisma.lineupEntry.upsert({
        where: { matchId_playerId: { matchId, playerId: entry.playerId } },
        update: { role: entry.role, inMinute: entry.inMinute, outMinute: entry.outMinute },
        create: { matchId, playerId: entry.playerId, role: entry.role, inMinute: entry.inMinute, outMinute: entry.outMinute },
      }),
    );
    await this.prisma.$transaction(ops);
    return this.prisma.lineupEntry.findMany({
      where: { matchId },
      include: { player: true },
      orderBy: [{ role: 'asc' }, { player: { name: 'asc' } }],
    });
  }

  async getLineup(matchId: string, teamId?: string) {
    await this.assertOwnership(matchId, teamId);
    return this.prisma.lineupEntry.findMany({
      where: { matchId },
      include: { player: true },
      orderBy: [{ role: 'asc' }, { player: { name: 'asc' } }],
    });
  }

  private async assertOwnership(matchId: string, teamId?: string) {
    if (!teamId) throw new ForbiddenException('Team not provided');
    const match = await this.prisma.match.findUnique({ where: { id: matchId } });
    if (!match) throw new NotFoundException('Match not found');
    if (match.teamId !== teamId) throw new ForbiddenException('Not allowed');
  }
}
