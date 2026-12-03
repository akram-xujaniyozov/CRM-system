import type { ColumnDef } from '@tanstack/react-table'
import { Eye, Pencil, Trash2 } from 'lucide-react'

import { Dropdown, RowAction } from '@/shared/components/custom'

import { TASK_STATUS_LABELS } from '../../constants/task.constants'
import type { TaskResponseDto, TaskStatus } from '../../types/dto'
import {
  canManageTask,
  getAllowedTransitions,
  type ActingUser,
} from '../../utils/task-transitions'
import { formatDueDate } from '../../utils/task.utils'
import {
  InactiveAssigneeBadge,
  OverdueBadge,
  PriorityBadge,
  StatusBadge,
} from '../TaskBadges'

export type TaskColumnHandlers = {
  user?: ActingUser | null
  onView: (task: TaskResponseDto) => void
  onEdit: (task: TaskResponseDto) => void
  onDelete: (task: TaskResponseDto) => void
  onStatusChange: (task: TaskResponseDto, status: TaskStatus) => void
}

const StatusCell = ({
  task,
  user,
  onStatusChange,
}: { task: TaskResponseDto } & Pick<
  TaskColumnHandlers,
  'user' | 'onStatusChange'
>) => {
  const allowed = getAllowedTransitions(task, user)
  const badge = <StatusBadge status={task.status} />
  if (allowed.length === 0) return badge

  return (
    <Dropdown
      trigger={
        <button
          type="button"
          aria-label="Holatni o'zgartirish"
          className="rounded-full focus-visible:ring-2"
        >
          {badge}
        </button>
      }
      groups={[
        {
          items: allowed.map((status) => ({
            label: TASK_STATUS_LABELS[status],
            onClick: () => onStatusChange(task, status),
          })),
        },
      ]}
      className="w-48 px-2 py-2 shadow-lg"
    />
  )
}

export const getTaskColumns = (
  h: TaskColumnHandlers,
): ColumnDef<TaskResponseDto>[] => [
  {
    accessorKey: 'title',
    header: 'Topshiriq',
    meta: { isSortable: true },
    cell: ({ row }) => (
      <div className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{row.original.title}</span>
        <span className="truncate text-xs text-dark-40">
          {row.original.client.fullName}
          {row.original.client.isDeleted && " (o'chirilgan)"}
        </span>
      </div>
    ),
  },
  {
    id: 'assignedTo',
    header: 'Ijrochi',
    cell: ({ row }) => {
      const a = row.original.assignedTo
      if (!a) return <span className="text-dark-40">Biriktirilmagan</span>
      return (
        <div className="flex flex-wrap items-center gap-2">
          <span>
            {a.firstName} {a.lastName}
          </span>
          {!a.isActive && <InactiveAssigneeBadge />}
        </div>
      )
    },
  },
  {
    accessorKey: 'priority',
    header: 'Ustuvorlik',
    meta: { isSortable: true },
    cell: ({ row }) => <PriorityBadge priority={row.original.priority} />,
  },
  {
    accessorKey: 'status',
    header: 'Holat',
    cell: ({ row }) => (
      <StatusCell
        task={row.original}
        user={h.user}
        onStatusChange={h.onStatusChange}
      />
    ),
  },
  {
    accessorKey: 'dueDate',
    header: 'Muddat',
    meta: { isSortable: true },
    cell: ({ row }) => (
      <div className="flex flex-wrap items-center gap-2">
        <span>{formatDueDate(row.original.dueDate)}</span>
        {row.original.isOverdue && <OverdueBadge />}
      </div>
    ),
  },
  {
    id: 'actions',
    header: () => null,
    cell: ({ row }) => {
      const task = row.original
      const manage = canManageTask(task, h.user)
      return (
        <div className="flex justify-end gap-2 pe-8">
          <RowAction
            label="Batafsil ko'rish"
            icon={Eye}
            onClick={() => h.onView(task)}
          />
          {manage && (
            <RowAction
              label="Tahrirlash"
              icon={Pencil}
              onClick={() => h.onEdit(task)}
            />
          )}
          {manage && (
            <RowAction
              label="O'chirish"
              icon={Trash2}
              onClick={() => h.onDelete(task)}
            />
          )}
        </div>
      )
    },
  },
]
