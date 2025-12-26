import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateMatchDto {
  @IsOptional()
  @IsString()
  teamId?: string;

  @IsString()
  opponentName: string;

  @IsOptional()
  @IsString()
  competitionId?: string;

  @IsDateString()
  date: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsInt()
  scoreFor?: number;

  @IsOptional()
  @IsInt()
  scoreAgainst?: number;

  @IsString()
  type: string;

  @IsOptional()
  @IsString()
  status?: string;
}
