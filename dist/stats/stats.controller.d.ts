import { StatsService } from './stats.service';
export declare class StatsController {
    private readonly statsService;
    constructor(statsService: StatsService);
    topScorers(user: any, competitionId?: string, year?: string): Promise<{
        playerId: string | null;
        playerName: string;
        playerNickname: string | null;
        goals: number;
    }[]>;
    topAssists(user: any, competitionId?: string, year?: string): Promise<{
        playerId: string | null;
        playerName: string;
        playerNickname: string | null;
        assists: number;
    }[]>;
    cards(user: any, competitionId?: string, year?: string): Promise<{
        playerId: string | null;
        playerName: string;
        playerNickname: string | null;
        type: string;
        count: number;
    }[]>;
    player(id: string): import("@prisma/client").Prisma.Prisma__PlayerClient<({
        lineups: {
            id: string;
            matchId: string;
            playerId: string;
            role: string;
            inMinute: number | null;
            outMinute: number | null;
            createdAt: Date;
        }[];
        attendance: {
            id: string;
            matchId: string;
            playerId: string;
            status: string;
            note: string | null;
            createdAt: Date;
        }[];
        events: {
            id: string;
            matchId: string;
            type: string;
            minute: number | null;
            scorerId: string | null;
            assistId: string | null;
            playerId: string | null;
            createdAt: Date;
        }[];
        goals: {
            id: string;
            matchId: string;
            type: string;
            minute: number | null;
            scorerId: string | null;
            assistId: string | null;
            playerId: string | null;
            createdAt: Date;
        }[];
        assists: {
            id: string;
            matchId: string;
            type: string;
            minute: number | null;
            scorerId: string | null;
            assistId: string | null;
            playerId: string | null;
            createdAt: Date;
        }[];
    } & {
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    teamCompetition(teamId: string, competitionId: string): Promise<{
        matches: number;
        gd: number;
        wins: number;
        draws: number;
        losses: number;
        gf: number;
        ga: number;
    }>;
    teamOverview(teamId: string): Promise<{
        matches: number;
        gd: number;
        wins: number;
        draws: number;
        losses: number;
        gf: number;
        ga: number;
    }>;
}
