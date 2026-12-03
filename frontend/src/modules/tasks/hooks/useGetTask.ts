// useGetTask.ts
import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGetOne } from '@/shared/lib/api'

import type { TaskActivityDto, TaskResponseDto } from '../types/dto'

export const useGetTask = (id?: string) => {
  const {
    data: task,
    isPending,
    error,
    refetch,
  } = useGetOne<TaskResponseDto>(
    QUERY_KEYS.TASKS.ONE(id ?? ''),
    URLS.tasks.getOne(id ?? ''),
    !!id,
  )
  return { task, isPending, error, refetch }
}

export const useGetTaskActivity = (id?: string) => {
  const {
    data: activity,
    isPending,
    error,
  } = useGetOne<TaskActivityDto[]>(
    QUERY_KEYS.TASKS.ACTIVITY(id ?? ''),
    URLS.tasks.activity(id ?? ''),
    !!id,
  )
  return { activity: activity ?? [], isPending, error }
}
