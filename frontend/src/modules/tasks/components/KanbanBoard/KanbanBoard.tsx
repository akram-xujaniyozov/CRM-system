// KanbanBoard.tsx
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  pointerWithin,
  rectIntersection,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { useEffect, useState } from 'react'

import { cn } from '@/shared/utils'

import { kanbanTokens as t } from './KanbanBoard.tokens'
import { KanbanCardView } from './KanbanCard'
import { KanbanColumn } from './KanbanColumn'
import {
  KANBAN_PAGE_SIZE,
  TASK_STATUSES,
  TASK_STATUS_LABELS,
} from '../../constants/task.constants'
import { useKanbanColumns, useUpdateTaskStatus } from '../../hooks'
import type { TaskResponseDto, TaskStatus } from '../../types/dto'
import {
  getAllowedTransitions,
  type ActingUser,
} from '../../utils/task-transitions'

type KanbanBoardProps = {
  user?: ActingUser | null
  onOpen: (task: TaskResponseDto) => void
}

// Avval kursor ostidagi ustun, topilmasa eng ko'p kesishgan ustun
const collisionDetection: CollisionDetection = (args) => {
  const pointer = pointerWithin(args)
  return pointer.length > 0 ? pointer : rectIntersection(args)
}

const initialLimits = Object.fromEntries(
  TASK_STATUSES.map((status) => [status, KANBAN_PAGE_SIZE]),
) as Record<TaskStatus, number>

export const KanbanBoard = ({ user, onOpen }: KanbanBoardProps) => {
  const [limits, setLimits] = useState(initialLimits)
  const [activeTask, setActiveTask] = useState<TaskResponseDto | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const columns = useKanbanColumns(limits)
  const { updateTaskStatus } = useUpdateTaskStatus()

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }), // bosish va surishni ajratadi
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }), // telefonda skroll buzilmaydi
    useSensor(KeyboardSensor),
  )

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  const handleDragStart = ({ active }: DragStartEvent) => {
    setNotice(null)
    setActiveTask((active.data.current?.task as TaskResponseDto) ?? null)
  }

  const handleDragEnd = ({ over }: DragEndEvent) => {
    const task = activeTask
    setActiveTask(null)
    if (!task || !over) return

    const to = over.id as TaskStatus
    if (to === task.status) return

    if (!getAllowedTransitions(task, user).includes(to)) {
      setNotice(
        `«${task.title}» topshirig'ini "${TASK_STATUS_LABELS[to]}" holatiga o'tkazib bo'lmaydi.`,
      )
      return // karta o'z joyida qoladi
    }

    updateTaskStatus(task, to, {
      onError: (error) =>
        setNotice(
          error.response?.data?.message ?? "Holatni o'zgartirib bo'lmadi.",
        ),
    })
  }

  const dropStateFor = (status: TaskStatus) => {
    if (!activeTask) return null
    if (status === activeTask.status) return null
    return getAllowedTransitions(activeTask, user).includes(status)
      ? 'allowed'
      : 'muted'
  }

  return (
    <div className={t.root}>
      {notice && (
        <p className={t.notice} role="alert">
          {notice}
        </p>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetection}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveTask(null)}
      >
        <div className={t.board}>
          {TASK_STATUSES.map((status) => {
            const column = columns[status]
            return (
              <KanbanColumn
                key={status}
                status={status}
                tasks={column.tasks}
                total={column.total}
                isPending={column.isPending}
                hasError={!!column.error}
                user={user}
                dropState={dropStateFor(status)}
                onLoadMore={() =>
                  setLimits((prev) => ({
                    ...prev,
                    [status]: prev[status] + KANBAN_PAGE_SIZE,
                  }))
                }
                onOpen={onOpen}
              />
            )
          })}
        </div>

        {/* Surilayotgan nusxa scroll konteynerlar ichida qirqilmaydi */}
        <DragOverlay>
          {activeTask && (
            <div className={cn(t.card, t.cardOverlay)}>
              <KanbanCardView task={activeTask} />
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  )
}
