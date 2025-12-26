import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: { team: true, memberships: { include: { team: true } } },
    });
  }

  findTeamByName(name: string) {
    return this.prisma.team.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive',
        },
      },
    });
  }

  findTeamById(id: string) {
    return this.prisma.team.findUnique({ where: { id } });
  }

  createOwner(email: string, password: string, teamName: string) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email,
          password,
          team: { create: { name: teamName } },
        },
        include: { team: true },
      });
      await tx.teamMember.create({
        data: {
          teamId: user.team!.id,
          userId: user.id,
          role: 'owner',
        },
      });
      return user;
    });
  }

  createMember(email: string, password: string, teamId: string) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { email, password },
      });
      await tx.teamMember.create({
        data: {
          teamId,
          userId: user.id,
          role: 'member',
        },
      });
      return tx.user.findUnique({
        where: { id: user.id },
        include: { memberships: { include: { team: true } } },
      });
    });
  }
}
