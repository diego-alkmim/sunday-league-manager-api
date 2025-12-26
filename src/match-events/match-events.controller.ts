import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { MatchEventsService } from './match-events.service';
import { CreateMatchEventDto } from './dto/create-match-event.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { TeamGuard } from '../common/guards/team.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('match-events')
@UseGuards(JwtAuthGuard, TeamGuard)
@Controller('matches/:matchId/events')
export class MatchEventsController {
  constructor(private readonly matchEventsService: MatchEventsService) {}

  @Get()
  findByMatch(@Param('matchId') matchId: string, @CurrentUser() user: any) {
    return this.matchEventsService.listByMatch(matchId, user?.teamId);
  }

  @Post()
  create(@Param('matchId') matchId: string, @Body() dto: CreateMatchEventDto, @CurrentUser() user: any) {
    return this.matchEventsService.create(matchId, dto, user?.teamId);
  }
}
