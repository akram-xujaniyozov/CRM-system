import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'
import type { ResponseDataWithPagination } from '@/shared/lib/api/types'

import type { TaskResponseDto } from '../types/dto'

export const useGetTasksList = (
  params: Record<string, string>,
  enabled = true,
) => {
  const { data, isPending, error } = useGet<
    ResponseDataWithPagination<TaskResponseDto>
  >(QUERY_KEYS.TASKS.LIST(params), URLS.tasks.getAll, {
    enabledLoad: enabled,
    staleTime: 15_000,
  })
  return {
    tasks: data?.items ?? [],
    total: data?.total ?? 0,
    isPending,
    error,
  }
}
