import { Typography } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

import {
  TASK_PRIORITY_LABELS,
  TASK_STATUS_LABELS,
} from '../../constants/task.constants'
import {
  taskPriorityTokens,
  taskStatusTokens,
} from '../../constants/task.tokens'
import type { TaskPriority, TaskStatus } from '../../types/dto'

const base =
  'inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium'

export const StatusBadge = ({ status }: { status: TaskStatus }) => (
  <Typography
    variant="span"
    className={cn(base, taskStatusTokens[status].badge)}
  >
    {TASK_STATUS_LABELS[status]}
  </Typography>
)

export const PriorityBadge = ({ priority }: { priority: TaskPriority }) => (
  <Typography
    variant="span"
    className={cn(base, taskPriorityTokens[priority].badge)}
  >
    {TASK_PRIORITY_LABELS[priority]}
  </Typography>
)

export const OverdueBadge = () => (
  <Typography variant="span" className={cn(base, 'bg-red-50 text-red-700')}>
    Muddati o'tgan
  </Typography>
)

export const InactiveAssigneeBadge = () => (
  <Typography variant="span" className={cn(base, 'bg-amber-50 text-amber-700')}>
    Ijrochi faolsiz
  </Typography>
)
