import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './database/prisma.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { CommentsModule } from './modules/comments/comments.module.js';
import { DashboardModule } from './modules/dashboard/dashboard.module.js';
import { ClientsModule } from './modules/clients/clients.module.js';
import { TasksModule } from './modules/tasks/tasks.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    ClientsModule,
    UsersModule,
    TasksModule,
    ClientsModule,
    CommentsModule,
    DashboardModule,
  ],
})
export class AppModule {}
