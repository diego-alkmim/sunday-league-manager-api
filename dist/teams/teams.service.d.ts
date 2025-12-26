import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
export declare class TeamsService {
    private prisma;
    constructor(prisma: PrismaService);
    list(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    }[]>;
    create(dto: CreateTeamDto, ownerId?: string): import("@prisma/client").Prisma.Prisma__TeamClient<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateTeamDto, userId?: string): Promise<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    }>;
    findOne(id: string, userId?: string): import("@prisma/client").Prisma.Prisma__TeamClient<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    assertOwnership(teamId: string, userId?: string): Promise<void>;
}
