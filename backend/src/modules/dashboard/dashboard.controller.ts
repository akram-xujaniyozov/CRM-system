import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';

import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';

import { DashboardService } from './dashboard.service.js';
import { DashboardTasksQueryDto } from './dto/dashboard-tasks-query.dto.js';

import { CurrentUser } from '../tasks/tasks.service.js';

type AuthRequest = {
  user: CurrentUser;
};

@Controller('dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'MANAGER', 'EMPLOYEE')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  getSummary(@Req() req: AuthRequest) {
    return this.dashboardService.getSummary(req.user);
  }

  @Get('tasks')
  getTasks(@Query() query: DashboardTasksQueryDto, @Req() req: AuthRequest) {
    return this.dashboardService.getTasks(req.user, query.type ?? 'recent');
  }
}
