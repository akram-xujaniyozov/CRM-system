import type { UserRole } from '@/modules/users/types/dto'

import type { TaskResponseDto, TaskStatus } from '../types/dto'

export type ActingUser = { id: string; role: UserRole }

const TRANSITIONS: Record<TaskStatus, { to: TaskStatus; employee: boolean }[]> =
  {
    NEW: [
      { to: 'IN_PROGRESS', employee: true },
      { to: 'CANCELLED', employee: false },
    ],
    IN_PROGRESS: [
      { to: 'COMPLETED', employee: true },
      { to: 'NEW', employee: false },
      { to: 'CANCELLED', employee: false },
    ],
    COMPLETED: [{ to: 'IN_PROGRESS', employee: false }],
    CANCELLED: [{ to: 'NEW', employee: false }],
  }

export const getAllowedTransitions = (
  task: TaskResponseDto,
  user?: ActingUser | null,
): TaskStatus[] => {
  if (!user) return []
  const all = TRANSITIONS[task.status]

  if (user.role === 'ADMIN') return all.map((t) => t.to)

  if (user.role === 'MANAGER') {
    return task.createdBy.id === user.id ? all.map((t) => t.to) : []
  }

  // EMPLOYEE: faqat o'ziga biriktirilgan, faqat ruxsat etilgan o'tishlar
  return task.assignedTo?.id === user.id
    ? all.filter((t) => t.employee).map((t) => t.to)
    : []
}

// Tahrirlash, o'chirish, biriktirish huquqi
export const canManageTask = (
  task: TaskResponseDto,
  user?: ActingUser | null,
) =>
  !!user &&
  (user.role === 'ADMIN' ||
    (user.role === 'MANAGER' && task.createdBy.id === user.id))
