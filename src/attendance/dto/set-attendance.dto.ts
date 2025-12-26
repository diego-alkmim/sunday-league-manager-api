import { IsArray, IsIn, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AttendanceEntryDto {
  @IsString()
  playerId: string;

  @IsIn(['present', 'absent'])
  status: 'present' | 'absent';

  @IsOptional()
  @IsString()
  note?: string;
}

export class SetAttendanceDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttendanceEntryDto)
  attendances: AttendanceEntryDto[];
}
