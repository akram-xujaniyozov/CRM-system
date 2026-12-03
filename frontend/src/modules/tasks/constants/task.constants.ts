import type { TaskPriority, TaskStatus } from '../types/dto'

export const TASK_STATUSES: readonly TaskStatus[] = [
  'NEW',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
]
export const TASK_PRIORITIES: readonly TaskPriority[] = [
  'LOW',
  'MEDIUM',
  'HIGH',
  'URGENT',
]

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  NEW: 'Yangi',
  IN_PROGRESS: 'Jarayonda',
  COMPLETED: 'Yakunlangan',
  CANCELLED: 'Bekor qilingan',
}

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
  LOW: 'Past',
  MEDIUM: "O'rta",
  HIGH: 'Yuqori',
  URGENT: 'Shoshilinch',
}

export const KANBAN_PAGE_SIZE = 50
