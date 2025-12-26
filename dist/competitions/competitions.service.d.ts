import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateCompetitionDto } from './dto/create-competition.dto';
import { UpdateCompetitionDto } from './dto/update-competition.dto';
export declare class CompetitionsService {
    private prisma;
    constructor(prisma: PrismaService);
    list(teamId?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }[]>;
    create(dto: CreateCompetitionDto, teamId?: string): import("@prisma/client").Prisma.Prisma__CompetitionClient<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateCompetitionDto, teamId?: string): Promise<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }>;
    delete(id: string, teamId?: string): Promise<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }>;
    private assertOwnership;
}
