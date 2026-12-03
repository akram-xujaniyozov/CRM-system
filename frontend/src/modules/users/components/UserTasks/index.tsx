import {
  OverdueBadge,
  PriorityBadge,
  StatusBadge,
} from '@/modules/tasks/components/TaskBadges'
import { useGetTasksList } from '@/modules/tasks/hooks'
import { Typography } from '@/shared/components/ui'

import type { UserResponseDto } from '../../types/dto'

const TASKS_PREVIEW_LIMIT = 10

export const UserTasks = ({
  user,
  onOpen,
}: {
  user: UserResponseDto
  onOpen: (taskId: string) => void
}) => {
  const filterKey = user.role === 'EMPLOYEE' ? 'assignedTo' : 'createdBy'
  const { tasks, total, isPending, error } = useGetTasksList({
    [filterKey]: user.id,
    limit: String(TASKS_PREVIEW_LIMIT),
    offset: '0',
  })

  if (isPending)
    return <div className="h-24 animate-pulse rounded-md bg-black/5" />
  if (error)
    return (
      <Typography className="text-destructive">
        Topshiriqlarni yuklashda xatolik yuz berdi.
      </Typography>
    )
  if (tasks.length === 0)
    return (
      <Typography className="text-sm text-dark-40">Topshiriq yo'q</Typography>
    )

  return (
    <>
      <ul className="flex flex-col divide-y">
        {tasks.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              onClick={() => onOpen(task.id)}
              className="flex w-full items-center justify-between gap-3 py-3 text-start hover:bg-black/[.02]"
            >
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">
                  {task.title}
                </span>
                <span className="truncate text-xs text-dark-40">
                  {task.client.fullName}
                </span>
              </span>
              <span className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                {task.isOverdue && <OverdueBadge />}
                <PriorityBadge priority={task.priority} />
                <StatusBadge status={task.status} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {total > tasks.length && (
        <p className="pt-3 text-xs text-dark-40">
          Yana {total - tasks.length} ta topshiriq bor
        </p>
      )}
    </>
  )
}
