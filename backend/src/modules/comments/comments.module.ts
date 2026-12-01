import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';
import { TasksModule } from '../tasks/tasks.module.js';

import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';

import { CommentsController } from './comments.controller.js';
import { CommentsService } from './comments.service.js';

@Module({
  imports: [AuthModule, TasksModule],
  controllers: [CommentsController],
  providers: [CommentsService, JwtAuthGuard, RolesGuard],
})
export class CommentsModule {}
