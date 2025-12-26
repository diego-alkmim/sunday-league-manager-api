import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

@Injectable()
export class PlayersService {
  constructor(private prisma: PrismaService) {}

  list(teamId?: string) {
    return this.prisma.player.findMany({
      where: teamId ? { teamId } : undefined,
      orderBy: { name: 'asc' },
    });
  }

  create(dto: CreatePlayerDto & { teamId: string }) {
    if (!dto.teamId) throw new ForbiddenException('Team not provided');
    return this.prisma.player.create({ data: dto });
  }

  async update(id: string, dto: UpdatePlayerDto, teamId?: string) {
    await this.assertOwnership(id, teamId);
    return this.prisma.player.update({ where: { id }, data: dto });
  }

  async delete(id: string, teamId?: string) {
    await this.assertOwnership(id, teamId);
    return this.prisma.player.delete({ where: { id } });
  }

  private async assertOwnership(playerId: string, teamId?: string) {
    if (!teamId) throw new ForbiddenException('Team not provided');
    const player = await this.prisma.player.findUnique({ where: { id: playerId } });
    if (!player) throw new NotFoundException('Player not found');
    if (player.teamId !== teamId) throw new ForbiddenException('Not allowed');
  }
}
