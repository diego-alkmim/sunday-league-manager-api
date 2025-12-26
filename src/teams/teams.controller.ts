import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('teams')
@UseGuards(JwtAuthGuard)
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Get()
  findAll() {
    return this.teamsService.list();
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.teamsService.findOne(id, user?.userId);
  }

  @Post()
  create(@Body() dto: CreateTeamDto, @CurrentUser() user: any) {
    return this.teamsService.create(dto, user?.userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTeamDto, @CurrentUser() user: any) {
    return this.teamsService.update(id, dto, user?.userId);
  }
}
