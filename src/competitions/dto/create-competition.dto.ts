import { IsOptional, IsString } from 'class-validator';

export class CreateCompetitionDto {
  @IsOptional()
  @IsString()
  teamId?: string;

  @IsString()
  name: string;

  @IsString()
  type: string; // league, knockout, friendly
}
