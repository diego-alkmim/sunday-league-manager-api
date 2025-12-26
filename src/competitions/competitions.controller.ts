import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { CompetitionsService } from './competitions.service';
import { CreateCompetitionDto } from './dto/create-competition.dto';
import { UpdateCompetitionDto } from './dto/update-competition.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';
import { TeamGuard } from '../common/guards/team.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('competitions')
@UseGuards(JwtAuthGuard, TeamGuard)
@Controller('competitions')
export class CompetitionsController {
  constructor(private readonly competitionsService: CompetitionsService) {}

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.competitionsService.list(user?.teamId);
  }

  @Post()
  create(@Body() dto: CreateCompetitionDto, @CurrentUser() user: any) {
    return this.competitionsService.create(dto, user?.teamId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateCompetitionDto, @CurrentUser() user: any) {
    return this.competitionsService.update(id, dto, user?.teamId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.competitionsService.delete(id, user?.teamId);
  }
}
