import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { SetAttendanceDto } from './dto/set-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async list(matchId: string, teamId?: string) {
    await this.assertMatchOwnership(matchId, teamId);
    return this.prisma.playerAvailability.findMany({
      where: { matchId },
      include: { player: true },
      orderBy: { player: { name: 'asc' } },
    });
  }

  async set(matchId: string, dto: SetAttendanceDto, teamId?: string) {
    await this.assertMatchOwnership(matchId, teamId);
    const operations = dto.attendances.map((entry) =>
      this.prisma.playerAvailability.upsert({
        where: {
          matchId_playerId: { matchId, playerId: entry.playerId },
        },
        update: { status: entry.status, note: entry.note },
        create: { matchId, playerId: entry.playerId, status: entry.status, note: entry.note },
      }),
    );
    await this.prisma.$transaction(operations);
    return this.list(matchId, teamId);
  }

  private async assertMatchOwnership(matchId: string, teamId?: string) {
    if (!teamId) throw new ForbiddenException('Team not provided');
    const match = await this.prisma.match.findUnique({ where: { id: matchId } });
    if (!match) throw new NotFoundException('Match not found');
    if (match.teamId !== teamId) throw new ForbiddenException('Not allowed');
  }
}
