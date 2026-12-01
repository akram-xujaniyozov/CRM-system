import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';

import { TasksService, CurrentUser } from './tasks.service.js';

import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { QueryTasksDto } from './dto/query-tasks.dto.js';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto.js';
import { AssignTaskDto } from './dto/assign-task.dto.js';

type AuthRequest = {
  user: CurrentUser;
};

@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'MANAGER', 'EMPLOYEE')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @Roles('ADMIN', 'MANAGER')
  create(@Body() dto: CreateTaskDto, @Req() req: AuthRequest) {
    return this.tasksService.create(dto, req.user);
  }

  @Get()
  findAll(@Query() query: QueryTasksDto, @Req() req: AuthRequest) {
    return this.tasksService.findAll(query, req.user);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string, @Req() req: AuthRequest) {
    return this.tasksService.findOne(id, req.user);
  }

  @Patch(':id')
  @Roles('ADMIN', 'MANAGER')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTaskDto,
    @Req() req: AuthRequest,
  ) {
    return this.tasksService.update(id, dto, req.user);
  }

  @Delete(':id')
  @Roles('ADMIN', 'MANAGER')
  remove(@Param('id', ParseUUIDPipe) id: string, @Req() req: AuthRequest) {
    return this.tasksService.remove(id, req.user);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTaskStatusDto,
    @Req() req: AuthRequest,
  ) {
    return this.tasksService.updateStatus(id, dto.status, req.user);
  }

  @Patch(':id/assign')
  @Roles('ADMIN', 'MANAGER')
  assign(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignTaskDto,
    @Req() req: AuthRequest,
  ) {
    return this.tasksService.assign(id, dto, req.user);
  }

  @Get(':id/activity')
  @Roles('ADMIN', 'MANAGER')
  getActivity(@Param('id', ParseUUIDPipe) id: string, @Req() req: AuthRequest) {
    return this.tasksService.getActivity(id, req.user);
  }
}
