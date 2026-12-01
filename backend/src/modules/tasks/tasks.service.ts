import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service.js';

import {
  Role,
  TaskPriority,
  TaskStatus,
} from '../../generated/prisma/client.js';

import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { QueryTasksDto } from './dto/query-tasks.dto.js';
import { AssignTaskDto } from './dto/assign-task.dto.js';

export type CurrentUser = {
  id: string;
  role: Role;
};

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  // Asia/Tashkent bo'yicha bugungi sana.
  private getTodayStart() {
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tashkent',
    }).format(new Date());

    return new Date(`${today}T00:00:00.000Z`);
  }

  private isOverdue(task: { dueDate: Date; status: TaskStatus }) {
    const isActive =
      task.status === TaskStatus.NEW || task.status === TaskStatus.IN_PROGRESS;

    return task.dueDate < this.getTodayStart() && isActive;
  }

  // Har bir role uchun task access filter.
  private getAccessWhere(user: CurrentUser) {
    if (user.role === Role.ADMIN) {
      return {};
    }

    if (user.role === Role.MANAGER) {
      return {
        client: {
          ownerId: user.id,
        },
      };
    }

    return {
      assignedToId: user.id,
    };
  }

  // Task mavjudligi va user unga kira olishini tekshiradi.
  async findAccessibleTask(id: string, user: CurrentUser) {
    const task = await this.prisma.task.findFirst({
      where: {
        id,
        deletedAt: null,
        ...this.getAccessWhere(user),
      },
      include: {
        client: {
          select: {
            id: true,
            fullName: true,
            companyName: true,
            phone: true,
            deletedAt: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            isActive: true,
          },
        },
        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  async create(dto: CreateTaskDto, user: CurrentUser) {
    if (user.role !== Role.ADMIN && user.role !== Role.MANAGER) {
      throw new ForbiddenException();
    }

    const client = await this.prisma.client.findFirst({
      where: {
        id: dto.clientId,
        deletedAt: null,
        ...(user.role === Role.MANAGER ? { ownerId: user.id } : {}),
      },
      select: { id: true },
    });

    if (!client) {
      throw new NotFoundException('Client not found');
    }

    if (new Date(dto.dueDate) < this.getTodayStart()) {
      throw new BadRequestException('Due date cannot be in the past');
    }

    if (dto.assignedToId) {
      await this.validateAssignee(dto.assignedToId);
    }

    return this.prisma.$transaction(async (tx) => {
      const task = await tx.task.create({
        data: {
          title: dto.title,
          description: dto.description,
          priority: dto.priority ?? TaskPriority.MEDIUM,
          dueDate: new Date(dto.dueDate),
          client: {
            connect: { id: dto.clientId },
          },
          createdBy: {
            connect: { id: user.id },
          },
          ...(dto.assignedToId
            ? {
                assignedTo: {
                  connect: { id: dto.assignedToId },
                },
              }
            : {}),
        },
      });

      await tx.taskActivity.create({
        data: {
          taskId: task.id,
          actorId: user.id,
          fromStatus: null,
          toStatus: TaskStatus.NEW,
        },
      });

      return task;
    });
  }

  async findAll(query: QueryTasksDto, user: CurrentUser) {
    const {
      status,
      priority,
      assignedToId,
      clientId,
      dueDateFrom,
      dueDateTo,
      overdue,
      q,
      sort = 'createdAt',
      order = 'desc',
      limit = 20,
      offset = 0,
    } = query;

    const today = this.getTodayStart();

    const where = {
      deletedAt: null,
      ...this.getAccessWhere(user),

      ...(status ? { status } : {}),
      ...(priority ? { priority } : {}),
      ...(assignedToId ? { assignedToId } : {}),
      ...(clientId ? { clientId } : {}),

      ...(dueDateFrom || dueDateTo
        ? {
            dueDate: {
              ...(dueDateFrom ? { gte: new Date(dueDateFrom) } : {}),
              ...(dueDateTo ? { lte: new Date(dueDateTo) } : {}),
            },
          }
        : {}),

      ...(overdue === true
        ? {
            status: {
              in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
            },
            dueDate: { lt: today },
          }
        : {}),

      ...(overdue === false
        ? {
            OR: [
              {
                status: {
                  in: [TaskStatus.COMPLETED, TaskStatus.CANCELLED],
                },
              },
              {
                dueDate: {
                  gte: today,
                },
              },
            ],
          }
        : {}),

      ...(q
        ? {
            title: {
              contains: q,
              mode: 'insensitive' as const,
            },
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.task.findMany({
        where,
        include: {
          client: {
            select: {
              id: true,
              fullName: true,
              deletedAt: true,
            },
          },
          assignedTo: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              isActive: true,
            },
          },
        },
        orderBy: {
          [sort]: order,
        },
        take: limit,
        skip: offset,
      }),
      this.prisma.task.count({ where }),
    ]);

    return {
      items: items.map((task) => ({
        ...task,
        isOverdue: this.isOverdue(task),
      })),
      total,
      limit,
      offset,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, user: CurrentUser) {
    const task = await this.findAccessibleTask(id, user);

    if (user.role === Role.EMPLOYEE) {
      return {
        ...task,
        isOverdue: this.isOverdue(task),
        client: {
          id: task.client.id,
          fullName: task.client.fullName,
        },
      };
    }

    return {
      ...task,
      isOverdue: this.isOverdue(task),
    };
  }

  async update(id: string, dto: UpdateTaskDto, user: CurrentUser) {
    if (user.role === Role.EMPLOYEE) {
      throw new ForbiddenException();
    }

    const task = await this.findAccessibleTask(id, user);

    if (dto.clientId) {
      const client = await this.prisma.client.findFirst({
        where: {
          id: dto.clientId,
          deletedAt: null,
          ...(user.role === Role.MANAGER ? { ownerId: user.id } : {}),
        },
        select: { id: true },
      });

      if (!client) {
        throw new NotFoundException('Client not found');
      }
    }

    if (dto.assignedToId) {
      await this.validateAssignee(dto.assignedToId);
    }

    if (dto.dueDate && new Date(dto.dueDate) < this.getTodayStart()) {
      throw new BadRequestException('Due date cannot be in the past');
    }

    const { clientId, assignedToId, dueDate, ...fields } = dto;

    return this.prisma.task.update({
      where: { id: task.id },
      data: {
        ...fields,
        ...(dueDate ? { dueDate: new Date(dueDate) } : {}),
        ...(clientId ? { client: { connect: { id: clientId } } } : {}),
        ...(assignedToId
          ? { assignedTo: { connect: { id: assignedToId } } }
          : {}),
      },
    });
  }

  async remove(id: string, user: CurrentUser) {
    if (user.role === Role.EMPLOYEE) {
      throw new ForbiddenException();
    }

    const task = await this.findAccessibleTask(id, user);

    return this.prisma.task.update({
      where: { id: task.id },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  private async validateAssignee(id: string) {
    const employee = await this.prisma.user.findFirst({
      where: {
        id,
        role: Role.EMPLOYEE,
        isActive: true,
      },
      select: { id: true },
    });

    if (!employee) {
      throw new BadRequestException('Assignee must be an active employee');
    }
  }

  async assign(id: string, dto: AssignTaskDto, user: CurrentUser) {
    if (user.role !== Role.ADMIN && user.role !== Role.MANAGER) {
      throw new ForbiddenException();
    }

    const task = await this.findAccessibleTask(id, user);

    if (dto.assignedToId) {
      await this.validateAssignee(dto.assignedToId);
    }

    return this.prisma.task.update({
      where: { id: task.id },
      data: {
        assignedTo: dto.assignedToId
          ? { connect: { id: dto.assignedToId } }
          : { disconnect: true },
      },
    });
  }

  async updateStatus(id: string, nextStatus: TaskStatus, user: CurrentUser) {
    const task = await this.findAccessibleTask(id, user);

    const transitions: Record<string, TaskStatus[]> = {
      [TaskStatus.NEW]: [TaskStatus.IN_PROGRESS, TaskStatus.CANCELLED],
      [TaskStatus.IN_PROGRESS]: [
        TaskStatus.COMPLETED,
        TaskStatus.NEW,
        TaskStatus.CANCELLED,
      ],
      [TaskStatus.COMPLETED]: [TaskStatus.IN_PROGRESS],
      [TaskStatus.CANCELLED]: [TaskStatus.NEW],
    };

    const allowed = transitions[task.status]?.includes(nextStatus);

    if (!allowed) {
      throw new ConflictException(
        `Cannot change task status from ${task.status} to ${nextStatus}`,
      );
    }

    const isEmployee = user.role === Role.EMPLOYEE;

    if (
      isEmployee &&
      ![
        `${TaskStatus.NEW}:${TaskStatus.IN_PROGRESS}`,
        `${TaskStatus.IN_PROGRESS}:${TaskStatus.COMPLETED}`,
      ].includes(`${task.status}:${nextStatus}`)
    ) {
      throw new ForbiddenException(
        'Employees cannot perform this status transition',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedTask = await tx.task.update({
        where: { id: task.id },
        data: {
          status: nextStatus,
          completedAt: nextStatus === TaskStatus.COMPLETED ? new Date() : null,
        },
      });

      await tx.taskActivity.create({
        data: {
          taskId: task.id,
          actorId: user.id,
          fromStatus: task.status,
          toStatus: nextStatus,
        },
      });

      return updatedTask;
    });
  }

  async getActivity(id: string, user: CurrentUser) {
    if (user.role === Role.EMPLOYEE) {
      throw new ForbiddenException();
    }

    await this.findAccessibleTask(id, user);

    return this.prisma.taskActivity.findMany({
      where: { taskId: id },
      include: {
        actor: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }
}
