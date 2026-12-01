import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service.js';

import {
  Role,
  TaskStatus,
  TaskPriority,
} from '../../generated/prisma/client.js';

import { CurrentUser } from '../tasks/tasks.service.js';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  private getTodayStart() {
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tashkent',
    }).format(new Date());

    return new Date(`${today}T00:00:00.000Z`);
  }

  private getNextDay(date: Date) {
    const next = new Date(date);
    next.setUTCDate(next.getUTCDate() + 1);
    return next;
  }

  private getWeekEnd() {
    const today = this.getTodayStart();
    const day = today.getUTCDay();

    // Dushanba - 1, Yakshanba - 0.
    const daysUntilSunday = day === 0 ? 0 : 7 - day;

    const end = new Date(today);
    end.setUTCDate(end.getUTCDate() + daysUntilSunday + 1);

    return end;
  }

  private getAccessWhere(user: CurrentUser) {
    if (user.role === Role.ADMIN) return {};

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

  async getSummary(user: CurrentUser) {
    if (user.role === Role.ADMIN) {
      return this.getAdminSummary();
    }

    if (user.role === Role.MANAGER) {
      return this.getManagerSummary(user);
    }

    return this.getEmployeeSummary(user);
  }

  private async getAdminSummary() {
    const today = this.getTodayStart();
    const last30Days = new Date(today);

    last30Days.setUTCDate(last30Days.getUTCDate() - 30);

    const [
      usersByRole,
      clientsCount,
      tasksByStatus,
      overdueCount,
      completedLast30Days,
    ] = await Promise.all([
      this.prisma.user.groupBy({
        by: ['role'],
        where: { isActive: true },
        _count: { _all: true },
      }),

      this.prisma.client.count({
        where: { deletedAt: null },
      }),

      this.prisma.task.groupBy({
        by: ['status'],
        where: { deletedAt: null },
        _count: { _all: true },
      }),

      this.prisma.task.count({
        where: {
          deletedAt: null,
          status: {
            in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
          },
          dueDate: { lt: today },
        },
      }),

      this.prisma.task.count({
        where: {
          deletedAt: null,
          status: TaskStatus.COMPLETED,
          completedAt: {
            gte: last30Days,
          },
        },
      }),
    ]);

    return {
      users: {
        total: usersByRole.reduce((sum, item) => sum + item._count._all, 0),
        byRole: usersByRole.map((item) => ({
          role: item.role,
          count: item._count._all,
        })),
      },

      clients: {
        total: clientsCount,
      },

      tasks: {
        byStatus: tasksByStatus.map((item) => ({
          status: item.status,
          count: item._count._all,
        })),
      },

      overdue: overdueCount,

      completedLast30Days,
    };
  }

  private async getManagerSummary(user: CurrentUser) {
    const accessWhere = {
      deletedAt: null,
      client: {
        ownerId: user.id,
      },
    };

    const [
      clientsCount,
      tasksByStatus,
      tasksByPriority,
      overdueCount,
      employeeWorkload,
    ] = await Promise.all([
      this.prisma.client.count({
        where: {
          ownerId: user.id,
          deletedAt: null,
        },
      }),

      this.prisma.task.groupBy({
        by: ['status'],
        where: accessWhere,
        _count: { _all: true },
      }),

      this.prisma.task.groupBy({
        by: ['priority'],
        where: accessWhere,
        _count: { _all: true },
      }),

      this.prisma.task.count({
        where: {
          ...accessWhere,
          status: {
            in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
          },
          dueDate: {
            lt: this.getTodayStart(),
          },
        },
      }),

      this.prisma.task.groupBy({
        by: ['assignedToId'],
        where: {
          ...accessWhere,
          assignedToId: { not: null },
          status: {
            in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
          },
        },
        _count: { _all: true },
      }),
    ]);

    const employeeIds = employeeWorkload
      .map((item) => item.assignedToId)
      .filter((id): id is string => id !== null);

    const employees = await this.prisma.user.findMany({
      where: {
        id: { in: employeeIds },
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        isActive: true,
      },
    });

    return {
      clients: {
        total: clientsCount,
      },

      tasks: {
        byStatus: tasksByStatus.map((item) => ({
          status: item.status,
          count: item._count._all,
        })),

        byPriority: tasksByPriority.map((item) => ({
          priority: item.priority,
          count: item._count._all,
        })),
      },

      overdue: overdueCount,

      employeeWorkload: employeeWorkload.map((item) => {
        const employee = employees.find(
          (entry) => entry.id === item.assignedToId,
        );

        return {
          employee,
          activeTasks: item._count._all,
        };
      }),
    };
  }

  private async getEmployeeSummary(user: CurrentUser) {
    const accessWhere = {
      deletedAt: null,
      assignedToId: user.id,
    };

    const today = this.getTodayStart();
    const tomorrow = this.getNextDay(today);
    const weekEnd = this.getWeekEnd();

    const [tasksByStatus, overdueCount, dueToday, dueThisWeek] =
      await Promise.all([
        this.prisma.task.groupBy({
          by: ['status'],
          where: accessWhere,
          _count: { _all: true },
        }),

        this.prisma.task.count({
          where: {
            ...accessWhere,
            status: {
              in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
            },
            dueDate: {
              lt: today,
            },
          },
        }),

        this.prisma.task.count({
          where: {
            ...accessWhere,
            status: {
              in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
            },
            dueDate: {
              gte: today,
              lt: tomorrow,
            },
          },
        }),

        this.prisma.task.count({
          where: {
            ...accessWhere,
            status: {
              in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
            },
            dueDate: {
              gte: today,
              lt: weekEnd,
            },
          },
        }),
      ]);

    return {
      tasks: {
        byStatus: tasksByStatus.map((item) => ({
          status: item.status,
          count: item._count._all,
        })),
      },

      overdue: overdueCount,
      dueToday,
      dueThisWeek,
    };
  }

  async getTasks(user: CurrentUser, type: 'recent' | 'overdue') {
    const where = {
      deletedAt: null,
      ...this.getAccessWhere(user),

      ...(type === 'overdue'
        ? {
            status: {
              in: [TaskStatus.NEW, TaskStatus.IN_PROGRESS],
            },
            dueDate: {
              lt: this.getTodayStart(),
            },
          }
        : {}),
    };

    const tasks = await this.prisma.task.findMany({
      where,
      take: type === 'recent' ? 10 : 100,
      orderBy: type === 'recent' ? { createdAt: 'desc' } : { dueDate: 'asc' },
      include: {
        client: {
          select: {
            id: true,
            fullName: true,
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
    });

    return tasks.map((task) => ({
      ...task,
      isOverdue:
        task.dueDate < this.getTodayStart() &&
        (task.status === TaskStatus.NEW ||
          task.status === TaskStatus.IN_PROGRESS),
    }));
  }
}
