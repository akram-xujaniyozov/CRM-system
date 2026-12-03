import type { TaskResponseDto } from '@/modules/tasks/types/dto'
import { QUERY_KEYS, URLS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'

import type { DashboardTasksType } from '../types/dto'

export const useGetDashboardTasks = (type: DashboardTasksType) => {
  const { data, isPending, error, refetch } = useGet<TaskResponseDto[]>(
    QUERY_KEYS.DASHBOARD.TASKS(type),
    URLS.dashboard.tasks,
    { enabledLoad: true, staleTime: 30_000 },
  )
  return { tasks: data ?? [], isPending, error, refetch }
}
