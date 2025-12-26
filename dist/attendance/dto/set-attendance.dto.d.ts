export declare class AttendanceEntryDto {
    playerId: string;
    status: 'present' | 'absent';
    note?: string;
}
export declare class SetAttendanceDto {
    attendances: AttendanceEntryDto[];
}
