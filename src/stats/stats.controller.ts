import { BadRequestException, Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { StatsService } from './stats.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiBearerAuth()
@ApiTags('stats')
@UseGuards(JwtAuthGuard)
@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('top-scorers')
  topScorers(@CurrentUser() user: any, @Query('competitionId') competitionId?: string, @Query('year') year?: string) {
    const teamId = user?.teamId;
    if (!teamId) throw new BadRequestException('User has no team');
    return this.statsService.topScorers(teamId, competitionId, year ? Number(year) : undefined);
  }

  @Get('top-assists')
  topAssists(@CurrentUser() user: any, @Query('competitionId') competitionId?: string, @Query('year') year?: string) {
    const teamId = user?.teamId;
    if (!teamId) throw new BadRequestException('User has no team');
    return this.statsService.topAssists(teamId, competitionId, year ? Number(year) : undefined);
  }

  @Get('cards')
  cards(@CurrentUser() user: any, @Query('competitionId') competitionId?: string, @Query('year') year?: string) {
    const teamId = user?.teamId;
    if (!teamId) throw new BadRequestException('User has no team');
    return this.statsService.cards(teamId, competitionId, year ? Number(year) : undefined);
  }

  @Get('player/:id')
  player(@Param('id') id: string) {
    return this.statsService.playerDetail(id);
  }

  @Get('team/:teamId/competition/:competitionId')
  teamCompetition(@Param('teamId') teamId: string, @Param('competitionId') competitionId: string) {
    return this.statsService.teamOverview(teamId, competitionId);
  }

  @Get('team/:teamId/overview')
  teamOverview(@Param('teamId') teamId: string) {
    return this.statsService.teamOverview(teamId);
  }
}
