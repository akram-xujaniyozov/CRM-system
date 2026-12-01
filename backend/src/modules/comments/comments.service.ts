import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service.js';
import { Role } from '../../generated/prisma/client.js';

import { TasksService, CurrentUser } from '../tasks/tasks.service.js';

import { CreateCommentDto } from './dto/create-comment.dto.js';
import { UpdateCommentDto } from './dto/update-comment.dto.js';

@Injectable()
export class CommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tasksService: TasksService,
  ) {}

  async findAll(taskId: string, user: CurrentUser) {
    await this.tasksService.findAccessibleTask(taskId, user);

    return this.prisma.taskComment.findMany({
      where: {
        taskId,
        deletedAt: null,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async create(taskId: string, dto: CreateCommentDto, user: CurrentUser) {
    await this.tasksService.findAccessibleTask(taskId, user);

    return this.prisma.taskComment.create({
      data: {
        content: dto.content,
        task: {
          connect: { id: taskId },
        },
        user: {
          connect: { id: user.id },
        },
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  private async findComment(id: string) {
    const comment = await this.prisma.taskComment.findFirst({
      where: {
        id,
        deletedAt: null,
        task: {
          deletedAt: null,
        },
      },
    });

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    return comment;
  }

  async update(id: string, dto: UpdateCommentDto, user: CurrentUser) {
    const comment = await this.findComment(id);

    if (comment.userId !== user.id) {
      throw new ForbiddenException('You can only edit your own comments');
    }

    await this.tasksService.findAccessibleTask(comment.taskId, user);

    return this.prisma.taskComment.update({
      where: { id },
      data: {
        content: dto.content,
      },
    });
  }

  async remove(id: string, user: CurrentUser) {
    const comment = await this.findComment(id);

    if (comment.userId !== user.id && user.role !== Role.ADMIN) {
      throw new ForbiddenException(
        'Only the author or admin can delete this comment',
      );
    }

    if (user.role !== Role.ADMIN) {
      await this.tasksService.findAccessibleTask(comment.taskId, user);
    }

    return this.prisma.taskComment.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
