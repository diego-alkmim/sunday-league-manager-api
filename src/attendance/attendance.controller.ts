import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { SetAttendanceDto } from './dto/set-attendance.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { TeamGuard } from '../common/guards/team.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('attendance')
@UseGuards(JwtAuthGuard, TeamGuard)
@Controller('matches/:matchId/attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  findAll(@Param('matchId') matchId: string, @CurrentUser() user: any) {
    return this.attendanceService.list(matchId, user?.teamId);
  }

  @Post()
  set(@Param('matchId') matchId: string, @Body() dto: SetAttendanceDto, @CurrentUser() user: any) {
    return this.attendanceService.set(matchId, dto, user?.teamId);
  }
}
