import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateMatchEventDto {
  @IsOptional()
  @IsString()
  teamId?: string;

  @IsIn(['goal', 'assist', 'yellow', 'red'])
  type: 'goal' | 'assist' | 'yellow' | 'red';

  @IsOptional()
  @IsInt()
  minute?: number;

  @IsOptional()
  @IsString()
  scorerId?: string;

  @IsOptional()
  @IsString()
  assistId?: string;

  @IsOptional()
  @IsString()
  playerId?: string;
}
