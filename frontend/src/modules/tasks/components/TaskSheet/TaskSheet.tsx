// modules/tasks/components/TaskSheet/TaskSheet.tsx
import { useEffect, useRef, useState } from 'react'

import { CommentsPanel, useGetComments } from '@/modules/comments'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/shared/components/ui'
import { cn, formatDateTime } from '@/shared/utils'

import { taskSheetTokens as t } from './TaskSheet.tokens'
import { useGetTask } from '../../hooks'
import type { TaskResponseDto } from '../../types/dto'
import { formatDueDate } from '../../utils/task.utils'
import {
  InactiveAssigneeBadge,
  OverdueBadge,
  PriorityBadge,
  StatusBadge,
} from '../TaskBadges'
import type { TaskSheetProps, Tab } from './TaskSheet.types'

const Field = ({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) => (
  <div className={t.field}>
    <dt className={t.label}>{label}</dt>
    <dd className={t.value}>{children}</dd>
  </div>
)

const TaskInfo = ({ task }: { task: TaskResponseDto }) => {
  const { client, assignedTo, createdBy } = task
  return (
    <div className={t.info}>
      <dl className={t.grid}>
        <Field label="Mijoz">
          {client.fullName}
          {client.isDeleted && <span className={t.sub}>O'chirilgan mijoz</span>}
          {client.companyName && (
            <span className={t.sub}>{client.companyName}</span>
          )}
          <a href={`tel:${client.phone}`} className={t.sub}>
            {client.phone}
          </a>
        </Field>

        <Field label="Ijrochi">
          {assignedTo ? (
            <span className="flex flex-wrap items-center gap-2">
              {assignedTo.firstName} {assignedTo.lastName}
              {!assignedTo.isActive && <InactiveAssigneeBadge />}
            </span>
          ) : (
            <span className="font-normal text-dark-40">Biriktirilmagan</span>
          )}
        </Field>

        <Field label="Muddat">
          <span className="flex flex-wrap items-center gap-2">
            {formatDueDate(task.dueDate)}
            {task.isOverdue && <OverdueBadge />}
          </span>
        </Field>

        <Field label="Yaratgan">
          {createdBy.firstName} {createdBy.lastName}
        </Field>
        <Field label="Yaratilgan sana">{formatDateTime(task.createdAt)}</Field>
        {task.completedAt && (
          <Field label="Yakunlangan sana">
            {formatDateTime(task.completedAt)}
          </Field>
        )}
      </dl>

      <div className={t.field}>
        <p className={t.label}>Tavsif</p>
        {task.description ? (
          <p className={t.description}>{task.description}</p>
        ) : (
          <p className="text-sm text-dark-40">Tavsif kiritilmagan</p>
        )}
      </div>
    </div>
  )
}

export const TaskSheet = ({ taskId, onClose }: TaskSheetProps) => {
  const lastId = useRef<string | null>(null)
  if (taskId) lastId.current = taskId
  const shownId = lastId.current ?? undefined

  const { task, isPending, error } = useGetTask(shownId)
  const { comments } = useGetComments(shownId)
  const [tab, setTab] = useState<Tab>('info')

  useEffect(() => {
    if (taskId) setTab('info')
  }, [taskId])

  return (
    <Sheet open={!!taskId} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className={t.content}>
        <SheetHeader className={t.header}>
          <SheetTitle className={t.title}>
            {task?.title ?? 'Topshiriq'}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Topshiriq ma'lumotlari va izohlari
          </SheetDescription>
          {task && (
            <div className={t.badges}>
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              {task.isOverdue && <OverdueBadge />}
            </div>
          )}
        </SheetHeader>

        {isPending && !task ? (
          <div className={t.skeleton} />
        ) : error || !task ? (
          <p role="alert" className={t.state}>
            Topshiriqni yuklab bo'lmadi yoki uni ko'rish huquqingiz yo'q.
          </p>
        ) : (
          <>
            <div className={t.tabs} role="tablist">
              {(
                [
                  ['info', "Ma'lumot"],
                  ['comments', `Izohlar (${comments.length})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={cn(t.tab, tab === key && t.tabActive)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className={t.body}>
              {tab === 'info' ? (
                <TaskInfo task={task} />
              ) : (
                <CommentsPanel key={task.id} taskId={task.id} />
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
