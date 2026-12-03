import type { TaskPriority, TaskStatus } from '../types/dto'

export const taskStatusTokens: Record<
  TaskStatus,
  { dot: string; badge: string; chart: string }
> = {
  NEW: {
    dot: 'bg-slate-400',
    badge: 'bg-slate-100 text-slate-700',
    chart: '#94a3b8',
  },
  IN_PROGRESS: {
    dot: 'bg-blue-500',
    badge: 'bg-blue-50 text-blue-700',
    chart: '#3b82f6',
  },
  COMPLETED: {
    dot: 'bg-green-600',
    badge: 'bg-green-50 text-green-700',
    chart: '#16a34a',
  },
  CANCELLED: {
    dot: 'bg-red-500',
    badge: 'bg-red-50 text-red-700',
    chart: '#ef4444',
  },
}

export const taskPriorityTokens: Record<TaskPriority, { badge: string }> = {
  LOW: { badge: 'bg-slate-100 text-slate-600' },
  MEDIUM: { badge: 'bg-blue-50 text-white' },
  HIGH: { badge: 'bg-amber-50 text-amber-700' },
  URGENT: { badge: 'bg-red-50 text-white' },
}
