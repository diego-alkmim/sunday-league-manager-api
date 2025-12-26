import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreateMatchEventDto } from './dto/create-match-event.dto';
export declare class MatchEventsService {
    private prisma;
    constructor(prisma: PrismaService);
    listByMatch(matchId: string, teamId?: string): Promise<{
        id: string;
        matchId: string;
        type: string;
        minute: number | null;
        scorerId: string | null;
        assistId: string | null;
        playerId: string | null;
        createdAt: Date;
    }[]>;
    create(matchId: string, dto: CreateMatchEventDto, teamId?: string): Promise<{
        id: string;
        matchId: string;
        type: string;
        minute: number | null;
        scorerId: string | null;
        assistId: string | null;
        playerId: string | null;
        createdAt: Date;
    }>;
    private assertMatchOwnership;
}
