declare class LineupEntryDto {
    playerId: string;
    role: 'starter' | 'sub';
    inMinute?: number;
    outMinute?: number;
}
export declare class SetLineupDto {
    teamId?: string;
    entries: LineupEntryDto[];
}
export {};
