import { QUERY_KEYS, URLS } from '@/shared/constants'
import type { ResponseDataWithPagination } from '@/shared/lib/api'
import { useGet } from '@/shared/lib/api'
import { buildQueryString } from '@/shared/utils'

import type { TaskResponseDto } from '../types/dto'

export type TasksQuery = {
  q: string
  priority: string | null
  status: string | null
  overdue: string | null
  limit: number
  offset: number
}

export const useGetTasks = (query: TasksQuery, enabled = true) => {
  const search = buildQueryString(query)

  const {
    data: tasks,
    isPending,
    error,
    refetch,
  } = useGet<ResponseDataWithPagination<TaskResponseDto>>(
    QUERY_KEYS.TASKS.ALL(search),
    URLS.tasks.getAll,
    { enabledLoad: enabled },
  )

  return { tasks, isPending, error, refetch }
}
