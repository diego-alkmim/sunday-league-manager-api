import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateMatchEventDto } from './dto/create-match-event.dto';

@Injectable()
export class MatchEventsService {
  constructor(private prisma: PrismaService) {}

  async listByMatch(matchId: string, teamId?: string) {
    await this.assertMatchOwnership(matchId, teamId);
    return this.prisma.matchEvent.findMany({
      where: { matchId },
      orderBy: { minute: 'asc' },
    });
  }

  async create(matchId: string, dto: CreateMatchEventDto, teamId?: string) {
    await this.assertMatchOwnership(matchId, teamId);
    const { teamId: _ignored, ...payload } = dto;
    return this.prisma.matchEvent.create({
      data: {
        ...payload,
        matchId,
      },
    });
  }

  private async assertMatchOwnership(matchId: string, teamId?: string) {
    if (!teamId) throw new ForbiddenException('Team not provided');
    const match = await this.prisma.match.findUnique({ where: { id: matchId } });
    if (!match) throw new NotFoundException('Match not found');
    if (match.teamId !== teamId) throw new ForbiddenException('Not allowed');
  }
}
