import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreatePlayerDto {
  @IsOptional()
  @IsString()
  teamId?: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  nickname?: string;

  @IsString()
  position: string;

  @IsOptional()
  @IsString()
  foot?: string;

  @IsOptional()
  @IsString()
  photoUrl?: string;

  @IsOptional()
  @IsInt()
  number?: number;
}
