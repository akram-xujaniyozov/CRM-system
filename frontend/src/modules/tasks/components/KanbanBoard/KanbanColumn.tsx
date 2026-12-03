import { useDroppable } from '@dnd-kit/core'

import { cn } from '@/shared/utils'

import { kanbanTokens as t } from './KanbanBoard.tokens'
import { KanbanCard } from './KanbanCard'
import { TASK_STATUS_LABELS } from '../../constants/task.constants'
import { taskStatusTokens } from '../../constants/task.tokens'
import type { TaskResponseDto, TaskStatus } from '../../types/dto'
import {
  getAllowedTransitions,
  type ActingUser,
} from '../../utils/task-transitions'

type KanbanColumnProps = {
  status: TaskStatus
  tasks: TaskResponseDto[]
  total: number
  isPending: boolean
  hasError: boolean
  user?: ActingUser | null
  dropState: null | 'allowed' | 'muted'
  onLoadMore: () => void
  onOpen: (task: TaskResponseDto) => void
}

export const KanbanColumn = ({
  status,
  tasks,
  total,
  isPending,
  hasError,
  user,
  dropState,
  onLoadMore,
  onOpen,
}: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <section
      className={cn(
        t.column,
        dropState === 'allowed' && t.columnAllowed,
        dropState === 'muted' && t.columnMuted,
        isOver && dropState === 'allowed' && t.columnOver,
      )}
    >
      <header className={t.columnHeader}>
        <h3 className={t.columnTitle}>
          <span
            className={cn(
              'size-2.5 rounded-full',
              taskStatusTokens[status].dot,
            )}
          />
          {TASK_STATUS_LABELS[status]}
        </h3>
        <span className={t.count}>{total}</span>
      </header>

      <div ref={setNodeRef} className={t.columnBody}>
        {isPending && [0, 1].map((i) => <div key={i} className={t.skeleton} />)}
        {hasError && <p className={t.empty}>Yuklashda xatolik</p>}
        {!isPending && !hasError && tasks.length === 0 && (
          <p className={t.empty}>Topshiriq yo'q</p>
        )}

        {tasks.map((task) => (
          <KanbanCard
            key={task.id}
            task={task}
            canDrag={getAllowedTransitions(task, user).length > 0}
            onOpen={onOpen}
          />
        ))}
      </div>

      {tasks.length < total && (
        <button type="button" className={t.loadMore} onClick={onLoadMore}>
          Yana yuklash ({total - tasks.length})
        </button>
      )}
    </section>
  )
}
