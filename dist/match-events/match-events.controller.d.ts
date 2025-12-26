import { MatchEventsService } from './match-events.service';
import { CreateMatchEventDto } from './dto/create-match-event.dto';
export declare class MatchEventsController {
    private readonly matchEventsService;
    constructor(matchEventsService: MatchEventsService);
    findByMatch(matchId: string, user: any): Promise<{
        id: string;
        matchId: string;
        type: string;
        minute: number | null;
        scorerId: string | null;
        assistId: string | null;
        playerId: string | null;
        createdAt: Date;
    }[]>;
    create(matchId: string, dto: CreateMatchEventDto, user: any): Promise<{
        id: string;
        matchId: string;
        type: string;
        minute: number | null;
        scorerId: string | null;
        assistId: string | null;
        playerId: string | null;
        createdAt: Date;
    }>;
}
