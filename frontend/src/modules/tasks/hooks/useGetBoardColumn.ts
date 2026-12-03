// useGetBoardColumn.ts — kanbanning bitta ustuni
import { useMemo, useRef } from 'react'

import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'
import type { ResponseDataWithPagination } from '@/shared/lib/api/types'

import { useTaskFilters } from './useTaskFilters'
import type { TaskResponseDto, TaskStatus } from '../types/dto'

type Paginated = ResponseDataWithPagination<TaskResponseDto>

export const useGetBoardColumn = (status: TaskStatus, limit: number) => {
  const filters = useTaskFilters()

  const params = useMemo(() => {
    const base = Object.fromEntries(filters.entries())
    delete base.status
    delete base.limit
    delete base.offset
    return { ...base, status, limit: String(limit), offset: '0' }
  }, [filters, status, limit])

  const { data, isPending, error, refetch } = useGet<Paginated>(
    QUERY_KEYS.TASKS.LIST(params),
    URLS.tasks.getAll,
    { enabledLoad: true, staleTime: 15_000 },
  )

  const lastData = useRef<Paginated | undefined>(undefined)
  if (data) lastData.current = data
  const current = data ?? lastData.current

  return {
    tasks: current?.items ?? [],
    total: current?.total ?? 0,
    isPending: isPending && !current,
    error,
    refetch,
  }
}

export const useKanbanColumns = (limits: Record<TaskStatus, number>) => ({
  NEW: useGetBoardColumn('NEW', limits.NEW),
  IN_PROGRESS: useGetBoardColumn('IN_PROGRESS', limits.IN_PROGRESS),
  COMPLETED: useGetBoardColumn('COMPLETED', limits.COMPLETED),
  CANCELLED: useGetBoardColumn('CANCELLED', limits.CANCELLED),
})
