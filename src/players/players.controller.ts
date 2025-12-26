import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { PlayersService } from './players.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { TeamGuard } from '../common/guards/team.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('players')
@UseGuards(JwtAuthGuard, TeamGuard)
@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Get()
  findAll(@Query('teamId') teamId: string | undefined, @CurrentUser() user: any) {
    const resolvedTeamId = teamId || user?.teamId;
    return this.playersService.list(resolvedTeamId);
  }

  @Post()
  create(@Body() dto: CreatePlayerDto, @CurrentUser() user: any) {
    return this.playersService.create({ ...dto, teamId: user?.teamId });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePlayerDto, @CurrentUser() user: any) {
    return this.playersService.update(id, dto, user?.teamId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.playersService.delete(id, user?.teamId);
  }
}
