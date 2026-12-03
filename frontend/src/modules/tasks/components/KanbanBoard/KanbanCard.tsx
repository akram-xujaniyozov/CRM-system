// KanbanCard.tsx
import { useDraggable } from '@dnd-kit/core'

import { cn } from '@/shared/utils'

import { kanbanTokens as t } from './KanbanBoard.tokens'
import type { TaskResponseDto } from '../../types/dto'
import { formatDueDate } from '../../utils/task.utils'
import {
  InactiveAssigneeBadge,
  OverdueBadge,
  PriorityBadge,
} from '../TaskBadges'

export const KanbanCardView = ({ task }: { task: TaskResponseDto }) => {
  const assignee = task.assignedTo
  const initials = assignee
    ? `${assignee.firstName[0]}${assignee.lastName[0]}`
    : null

  return (
    <>
      <p className={t.cardTitle}>{task.title}</p>
      <p className={t.cardClient}>
        {task.client.fullName}
        {task.client.isDeleted && " (o'chirilgan)"}
      </p>

      <div className={t.cardBadges}>
        <PriorityBadge priority={task.priority} />
        {task.isOverdue && <OverdueBadge />}
        {assignee && !assignee.isActive && <InactiveAssigneeBadge />}
      </div>

      <div className={t.cardFooter}>
        <span className={task.isOverdue ? t.dueOverdue : t.due}>
          {formatDueDate(task.dueDate)}
        </span>
        {initials ? (
          <span
            className={t.avatar}
            title={`${assignee?.firstName} ${assignee?.lastName}`}
          >
            {initials}
          </span>
        ) : (
          <span>Biriktirilmagan</span>
        )}
      </div>
    </>
  )
}

type KanbanCardProps = {
  task: TaskResponseDto
  canDrag: boolean
  onOpen: (task: TaskResponseDto) => void
}

export const KanbanCard = ({ task, canDrag, onOpen }: KanbanCardProps) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
    data: { task },
    disabled: !canDrag,
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      title={
        canDrag ? undefined : "Bu topshiriqning holatini o'zgartira olmaysiz"
      }
      className={cn(
        t.card,
        canDrag ? t.cardDraggable : t.cardLocked,
        isDragging && t.cardGhost,
      )}
      onClick={() => onOpen(task)}
    >
      <KanbanCardView task={task} />
    </div>
  )
}
