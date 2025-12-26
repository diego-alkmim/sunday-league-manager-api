import { CompetitionsService } from './competitions.service';
import { CreateCompetitionDto } from './dto/create-competition.dto';
import { UpdateCompetitionDto } from './dto/update-competition.dto';
export declare class CompetitionsController {
    private readonly competitionsService;
    constructor(competitionsService: CompetitionsService);
    findAll(user: any): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }[]>;
    create(dto: CreateCompetitionDto, user: any): import("@prisma/client").Prisma.Prisma__CompetitionClient<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateCompetitionDto, user: any): Promise<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }>;
    remove(id: string, user: any): Promise<{
        id: string;
        name: string;
        type: string;
        teamId: string;
        createdAt: Date;
    }>;
}
