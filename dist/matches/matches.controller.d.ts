import { MatchesService } from './matches.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { SetLineupDto } from './dto/set-lineup.dto';
export declare class MatchesController {
    private readonly matchesService;
    constructor(matchesService: MatchesService);
    findAll(user: any, teamId?: string, year?: string, take?: string, skip?: string): import("@prisma/client").Prisma.PrismaPromise<({
        competition: {
            id: string;
            name: string;
            type: string;
            teamId: string;
            createdAt: Date;
        } | null;
    } & {
        id: string;
        teamId: string;
        opponentName: string;
        competitionId: string | null;
        date: Date;
        location: string | null;
        scoreFor: number | null;
        scoreAgainst: number | null;
        type: string;
        status: string;
        createdAt: Date;
    })[]>;
    findOne(id: string, user: any): Promise<({
        competition: {
            id: string;
            name: string;
            type: string;
            teamId: string;
            createdAt: Date;
        } | null;
        lineups: ({
            player: {
                id: string;
                teamId: string;
                name: string;
                nickname: string | null;
                position: string;
                foot: string | null;
                number: number | null;
                createdAt: Date;
            };
        } & {
            id: string;
            matchId: string;
            playerId: string;
            role: string;
            inMinute: number | null;
            outMinute: number | null;
            createdAt: Date;
        })[];
        events: ({
            scorer: {
                id: string;
                teamId: string;
                name: string;
                nickname: string | null;
                position: string;
                foot: string | null;
                number: number | null;
                createdAt: Date;
            } | null;
            assist: {
                id: string;
                teamId: string;
                name: string;
                nickname: string | null;
                position: string;
                foot: string | null;
                number: number | null;
                createdAt: Date;
            } | null;
            player: {
                id: string;
                teamId: string;
                name: string;
                nickname: string | null;
                position: string;
                foot: string | null;
                number: number | null;
                createdAt: Date;
            } | null;
        } & {
            id: string;
            matchId: string;
            type: string;
            minute: number | null;
            scorerId: string | null;
            assistId: string | null;
            playerId: string | null;
            createdAt: Date;
        })[];
        attendance: {
            id: string;
            matchId: string;
            playerId: string;
            status: string;
            note: string | null;
            createdAt: Date;
        }[];
    } & {
        id: string;
        teamId: string;
        opponentName: string;
        competitionId: string | null;
        date: Date;
        location: string | null;
        scoreFor: number | null;
        scoreAgainst: number | null;
        type: string;
        status: string;
        createdAt: Date;
    }) | null>;
    create(dto: CreateMatchDto, user: any): import("@prisma/client").Prisma.Prisma__MatchClient<{
        id: string;
        teamId: string;
        opponentName: string;
        competitionId: string | null;
        date: Date;
        location: string | null;
        scoreFor: number | null;
        scoreAgainst: number | null;
        type: string;
        status: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateMatchDto, user: any): Promise<{
        id: string;
        teamId: string;
        opponentName: string;
        competitionId: string | null;
        date: Date;
        location: string | null;
        scoreFor: number | null;
        scoreAgainst: number | null;
        type: string;
        status: string;
        createdAt: Date;
    }>;
    remove(id: string, user: any): Promise<{
        id: string;
        teamId: string;
        opponentName: string;
        competitionId: string | null;
        date: Date;
        location: string | null;
        scoreFor: number | null;
        scoreAgainst: number | null;
        type: string;
        status: string;
        createdAt: Date;
    }>;
    setLineup(id: string, dto: SetLineupDto, user: any): Promise<({
        player: {
            id: string;
            teamId: string;
            name: string;
            nickname: string | null;
            position: string;
            foot: string | null;
            number: number | null;
            createdAt: Date;
        };
    } & {
        id: string;
        matchId: string;
        playerId: string;
        role: string;
        inMinute: number | null;
        outMinute: number | null;
        createdAt: Date;
    })[]>;
    getLineup(id: string, user: any): Promise<({
        player: {
            id: string;
            teamId: string;
            name: string;
            nickname: string | null;
            position: string;
            foot: string | null;
            number: number | null;
            createdAt: Date;
        };
    } & {
        id: string;
        matchId: string;
        playerId: string;
        role: string;
        inMinute: number | null;
        outMinute: number | null;
        createdAt: Date;
    })[]>;
}
