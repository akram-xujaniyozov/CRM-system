import type { TaskStatus, TaskPriority } from '../../types/dto'

export type TaskFiltersProps = {
  view: 'table' | 'kanban'
  priority: TaskPriority | null
  status: TaskStatus | null
  overdue: boolean
  onPriorityChange: (value: TaskPriority | null) => void
  onStatusChange: (value: TaskStatus | null) => void
  onOverdueChange: (value: boolean) => void
}
