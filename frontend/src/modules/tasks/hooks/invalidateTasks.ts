import { client as queryClient } from '@/app/providers/QueryProvider'
import { QUERY_KEYS } from '@/shared/constants'

export const invalidateTasks = () => {
  queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASKS.ROOT })
  queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASKS.ACTIVITY_ROOT })
  queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DASHBOARD.SUMMARY })
  queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DASHBOARD.TASKS_ROOT })
}
