export declare class CreateMatchEventDto {
    teamId?: string;
    type: 'goal' | 'assist' | 'yellow' | 'red';
    minute?: number;
    scorerId?: string;
    assistId?: string;
    playerId?: string;
}
