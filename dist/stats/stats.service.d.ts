import { PrismaService } from '../prisma/prisma/prisma.service';
export declare class StatsService {
    private prisma;
    constructor(prisma: PrismaService);
    topScorers(teamId: string, competitionId?: string, year?: number): Promise<{
        playerId: string | null;
        playerName: string;
        playerNickname: string | null;
        goals: number;
    }[]>;
    topAssists(teamId: string, competitionId?: string, year?: number): Promise<{
        playerId: string | null;
        playerName: string;
        playerNickname: string | null;
        assists: number;
    }[]>;
    cards(teamId: string, competitionId?: string, year?: number): Promise<{
        playerId: string | null;
        playerName: string;
        playerNickname: string | null;
        type: string;
        count: number;
    }[]>;
    playerDetail(playerId: string): import("@prisma/client").Prisma.Prisma__PlayerClient<({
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
    teamOverview(teamId: string, competitionId?: string): Promise<{
        matches: number;
        gd: number;
        wins: number;
        draws: number;
        losses: number;
        gf: number;
        ga: number;
    }>;
}
