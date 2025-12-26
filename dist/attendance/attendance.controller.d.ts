import { AttendanceService } from './attendance.service';
import { SetAttendanceDto } from './dto/set-attendance.dto';
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    findAll(matchId: string, user: any): Promise<({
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
    set(matchId: string, dto: SetAttendanceDto, user: any): Promise<({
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
}
