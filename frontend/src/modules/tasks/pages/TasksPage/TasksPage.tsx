import {
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryStates,
} from 'nuqs'
import { useCallback, useEffect, useState } from 'react'

import { useMe } from '@/modules/auth/hooks'
import { Pagination } from '@/shared/components/custom'
import { Typography } from '@/shared/components/ui'
import { PagesLayout } from '@/shared/layouts/pages'
import type { LimitOptionsType } from '@/shared/types'

import {
  TaskSheet,
  useTaskActions,
  KanbanBoard,
  TaskFilters,
  ViewSwitch,
  TasksTable,
} from '../../components'
import { useGetTasks, useUpdateTaskStatus } from '../../hooks'
import type { TaskPriority, TaskResponseDto, TaskStatus } from '../../types/dto'

export const TasksPage = () => {
  const { user } = useMe()

  const [query, setQuery] = useQueryStates({
    view: parseAsStringEnum<'table' | 'kanban'>([
      'table',
      'kanban',
    ]).withDefault('table'),
    q: parseAsString.withDefault(''),
    priority: parseAsString,
    status: parseAsString,
    overdue: parseAsString,
    limit: parseAsInteger.withDefault(10),
    offset: parseAsInteger.withDefault(0),
  })

  const isTable = query.view === 'table'
  const { tasks, isPending, error } = useGetTasks({
    q: query.q,
    priority: query.priority,
    status: query.status,
    overdue: query.overdue,
    limit: query.limit,
    offset: query.offset,
  })
  const { updateTaskStatus } = useUpdateTaskStatus()

  const [sheetTaskId, setSheetTaskId] = useState<string | null>(null)

  const [qInput, setQInput] = useState(query.q)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (qInput !== query.q) {
        setQuery({ q: qInput, offset: 0 })
      }
    }, 400)
    return () => clearTimeout(timer)
  }, [qInput, query.q, setQuery])

  const actions = useTaskActions()

  const openDetail = useCallback(
    (task: TaskResponseDto) => setSheetTaskId(task.id),
    [],
  )

  const changeStatus = useCallback(
    (task: TaskResponseDto, next: TaskStatus) => updateTaskStatus(task, next),
    [updateTaskStatus],
  )

  const canCreate = user?.role === 'ADMIN' || user?.role === 'MANAGER'

  return (
    <PagesLayout
      title="Topshiriqlar"
      description="Topshiriqlarni jadval yoki kanban ko'rinishida boshqarish"
      actionLabel={canCreate ? 'Yangi topshiriq' : undefined}
      onAction={canCreate ? actions.openCreate : undefined}
      extraActions={
        <ViewSwitch
          value={query.view}
          onChange={(view) => {
            setQuery({ view, offset: 0 })
          }}
        />
      }
      search={{
        value: qInput,
        onChange: setQInput,
        placeholder: 'Topshiriq sarlavhasi...',
      }}
      filters={
        <TaskFilters
          view={query.view}
          priority={query.priority as TaskPriority | null}
          status={query.status as TaskStatus | null}
          overdue={query.overdue === 'true'}
          onPriorityChange={(priority) => setQuery({ priority, offset: 0 })}
          onStatusChange={(status) => setQuery({ status, offset: 0 })}
          onOverdueChange={(value) =>
            setQuery({ overdue: value ? 'true' : null, offset: 0 })
          }
        />
      }
      bare={!isTable}
      pagination={
        isTable &&
        tasks && (
          <Pagination
            currentPageIndex={Math.floor(query.offset / query.limit) + 1}
            totalPages={tasks.totalPages}
            totalItems={tasks.total}
            limit={String(query.limit) as LimitOptionsType}
            onPageChange={(page) =>
              setQuery({ offset: (page - 1) * query.limit })
            }
            onLimitChange={(value) =>
              setQuery({ limit: Number(value), offset: 0 })
            }
          />
        )
      }
      dialog={
        <>
          {actions.dialogs}
          <TaskSheet
            taskId={sheetTaskId}
            onClose={() => setSheetTaskId(null)}
          />
        </>
      }
    >
      {isTable ? (
        error ? (
          <Typography className="text-sm text-destructive">
            Topshiriqlarni yuklashda xatolik yuz berdi.
          </Typography>
        ) : (
          <TasksTable
            data={tasks?.items ?? []}
            isLoading={isPending}
            user={user}
            onView={openDetail}
            onEdit={actions.openEdit}
            onDelete={actions.askDelete}
            onStatusChange={changeStatus}
          />
        )
      ) : (
        <KanbanBoard user={user} onOpen={openDetail} />
      )}
    </PagesLayout>
  )
}
