import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamsService {
  constructor(private prisma: PrismaService) {}

  list() {
    return this.prisma.team.findMany({ orderBy: { createdAt: 'desc' } });
  }

  create(dto: CreateTeamDto, ownerId?: string) {
    if (!ownerId) throw new ForbiddenException('Not allowed');
    return this.prisma.team.create({ data: { ...dto, ownerId } });
  }

  async update(id: string, dto: UpdateTeamDto, userId?: string) {
    await this.assertOwnership(id, userId);
    return this.prisma.team.update({ where: { id }, data: dto });
  }

  findOne(id: string, userId?: string) {
    return this.prisma.team.findFirst({
      where: { id, ownerId: userId ?? undefined },
    });
  }

  async assertOwnership(teamId: string, userId?: string) {
    if (!userId) throw new ForbiddenException('Not allowed');
    const team = await this.prisma.team.findUnique({ where: { id: teamId } });
    if (!team) throw new NotFoundException('Team not found');
    if (team.ownerId !== userId) throw new ForbiddenException('Not allowed');
  }
}
