import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateCompetitionDto } from './dto/create-competition.dto';
import { UpdateCompetitionDto } from './dto/update-competition.dto';

@Injectable()
export class CompetitionsService {
  constructor(private prisma: PrismaService) {}

  list(teamId?: string) {
    return this.prisma.competition.findMany({
      where: teamId ? { teamId } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  create(dto: CreateCompetitionDto, teamId?: string) {
    if (!teamId) throw new ForbiddenException('Team not provided');
    return this.prisma.competition.create({ data: { ...dto, teamId } });
  }

  async update(id: string, dto: UpdateCompetitionDto, teamId?: string) {
    await this.assertOwnership(id, teamId);
    return this.prisma.competition.update({ where: { id }, data: dto });
  }

  async delete(id: string, teamId?: string) {
    await this.assertOwnership(id, teamId);
    return this.prisma.competition.delete({ where: { id } });
  }

  private async assertOwnership(id: string, teamId?: string) {
    if (!teamId) throw new ForbiddenException('Team not provided');
    const comp = await this.prisma.competition.findUnique({ where: { id } });
    if (!comp) throw new NotFoundException('Competition not found');
    if (comp.teamId !== teamId) throw new ForbiddenException('Not allowed');
  }
}
