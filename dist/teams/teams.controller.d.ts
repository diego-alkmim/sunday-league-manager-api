import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
export declare class TeamsController {
    private readonly teamsService;
    constructor(teamsService: TeamsService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    }[]>;
    findOne(id: string, user: any): import("@prisma/client").Prisma.Prisma__TeamClient<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    create(dto: CreateTeamDto, user: any): import("@prisma/client").Prisma.Prisma__TeamClient<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateTeamDto, user: any): Promise<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    }>;
}
