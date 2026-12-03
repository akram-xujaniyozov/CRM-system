import { PriorityBadge } from '@/modules/tasks/components/TaskBadges'
import { type TaskResponseDto } from '@/modules/tasks/types/dto'
import { formatDueDate } from '@/modules/tasks/utils/task.utils'
import { cn } from '@/shared/utils'

import { dashboardTokens as t } from '../constants/dashboard.tokens'

type TaskListCardProps = {
  title: string
  tasks: TaskResponseDto[]
  isPending?: boolean
  emptyText: string
  className?: string
}

export const TaskListCard = ({
  title,
  tasks,
  isPending,
  emptyText,
  className,
}: TaskListCardProps) => (
  <div className={cn(t.card, className)}>
    <div className={t.cardHeader}>
      <h2 className={t.cardTitle}>{title}</h2>
      {!isPending && <span className={t.cardMeta}>{tasks.length} ta</span>}
    </div>

    {isPending ? (
      <div className="flex flex-col gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn(t.skeleton, 'h-12')} />
        ))}
      </div>
    ) : tasks.length === 0 ? (
      <p className={t.empty}>{emptyText}</p>
    ) : (
      <ul className={t.list.root}>
        {tasks.map((task) => (
          <li key={task.id} className={t.list.row}>
            <div className={t.list.main}>
              <span className={t.list.title}>{task.title}</span>
              <span className={t.list.sub}>{task.client.fullName}</span>
            </div>
            <div className={t.list.side}>
              <PriorityBadge priority={task.priority} />
              <span className={task.isOverdue ? t.list.dueOverdue : t.list.due}>
                {formatDueDate(task.dueDate)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
)
