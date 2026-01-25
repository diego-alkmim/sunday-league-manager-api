import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  Delete,
} from '@nestjs/common';
import { MatchesService } from './matches.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { SetLineupDto } from './dto/set-lineup.dto';
import { TeamGuard } from '../common/guards/team.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('matches')
@UseGuards(JwtAuthGuard, TeamGuard)
@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Get()
  findAll(
    @CurrentUser() user: any,
    @Query('teamId') teamId?: string,
    @Query('year') year?: string,
    @Query('take') take?: string,
    @Query('skip') skip?: string,
  ) {
    const resolvedTeamId = teamId || user?.teamId;
    const resolvedYear = year ? Number(year) : undefined;
    const resolvedTake = take ? Number(take) : 10;
    const resolvedSkip = skip ? Number(skip) : 0;
    return this.matchesService.list(
      resolvedTeamId,
      resolvedYear,
      resolvedTake,
      resolvedSkip,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.matchesService.findOne(id, user?.teamId);
  }

  @Post()
  create(@Body() dto: CreateMatchDto, @CurrentUser() user: any) {
    return this.matchesService.create({ ...dto, teamId: user?.teamId });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateMatchDto,
    @CurrentUser() user: any,
  ) {
    return this.matchesService.update(id, dto, user?.teamId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.matchesService.delete(id, user?.teamId);
  }

  @Post(':id/lineup')
  setLineup(
    @Param('id') id: string,
    @Body() dto: SetLineupDto,
    @CurrentUser() user: any,
  ) {
    return this.matchesService.setLineup(id, dto, user?.teamId);
  }

  @Get(':id/lineup')
  getLineup(@Param('id') id: string, @CurrentUser() user: any) {
    return this.matchesService.getLineup(id, user?.teamId);
  }
}
