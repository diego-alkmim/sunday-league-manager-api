import { PrismaService } from '../prisma/prisma/prisma.service';
import { SetAttendanceDto } from './dto/set-attendance.dto';
export declare class AttendanceService {
    private prisma;
    constructor(prisma: PrismaService);
    list(matchId: string, teamId?: string): Promise<({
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
        status: string;
        note: string | null;
        createdAt: Date;
    })[]>;
    set(matchId: string, dto: SetAttendanceDto, teamId?: string): Promise<({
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
        status: string;
        note: string | null;
        createdAt: Date;
    })[]>;
    private assertMatchOwnership;
}
