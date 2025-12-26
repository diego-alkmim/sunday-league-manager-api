import { IsArray, IsIn, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class LineupEntryDto {
  @IsString()
  playerId: string;

  @IsIn(['starter', 'sub'])
  role: 'starter' | 'sub';

  @IsOptional()
  @IsInt()
  inMinute?: number;

  @IsOptional()
  @IsInt()
  outMinute?: number;
}

export class SetLineupDto {
  @IsOptional()
  @IsString()
  teamId?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LineupEntryDto)
  entries: LineupEntryDto[];
}
