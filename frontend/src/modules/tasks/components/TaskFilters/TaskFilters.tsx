import { cn } from '@/shared/utils'

import type { TaskFiltersProps } from './TaskFilters.types'
import {
  TASK_PRIORITIES,
  TASK_PRIORITY_LABELS,
  TASK_STATUSES,
  TASK_STATUS_LABELS,
} from '../../constants/task.constants'

const chip = 'rounded-full border px-3 py-1 text-sm transition-colors'
const chipOn = 'border-primary-10 bg-primary-10/10 text-primary-10'
const chipOff = 'bg-white text-dark-40 hover:bg-black/[.03]'

const Chip = ({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={cn(chip, active ? chipOn : chipOff)}
  >
    {children}
  </button>
)

export const TaskFilters = ({
  view,
  priority,
  status,
  overdue,
  onPriorityChange,
  onStatusChange,
  onOverdueChange,
}: TaskFiltersProps) => (
  <div className="flex flex-wrap items-center gap-2">
    {TASK_PRIORITIES.map((p) => (
      <Chip
        key={p}
        active={priority === p}
        onClick={() => onPriorityChange(priority === p ? null : p)}
      >
        {TASK_PRIORITY_LABELS[p]}
      </Chip>
    ))}
    {view === 'table' &&
      TASK_STATUSES.map((s) => (
        <Chip
          key={s}
          active={status === s}
          onClick={() => onStatusChange(status === s ? null : s)}
        >
          {TASK_STATUS_LABELS[s]}
        </Chip>
      ))}
    <Chip active={overdue} onClick={() => onOverdueChange(!overdue)}>
      Muddati o'tgan
    </Chip>
  </div>
)
