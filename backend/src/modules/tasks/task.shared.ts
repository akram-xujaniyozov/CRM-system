import { Prisma, Role, TaskStatus } from '../../generated/prisma/client.js';
import type { CurrentUser } from './tasks.service.js';

export const OPEN_STATUSES: readonly TaskStatus[] = [
  TaskStatus.NEW,
  TaskStatus.IN_PROGRESS,
];

export const getTaskAccessWhere = (
  user: CurrentUser,
): Prisma.TaskWhereInput => {
  if (user.role === Role.ADMIN) return {};
  if (user.role === Role.MANAGER) return { client: { ownerId: user.id } };
  return { assignedToId: user.id };
};
