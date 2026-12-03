import { client as queryClient } from '@/app/providers/QueryProvider'
import { QUERY_KEYS } from '@/shared/constants'

export const invalidateComments = (taskId: string) =>
  queryClient.invalidateQueries({
    queryKey: QUERY_KEYS.COMMENTS.BY_TASK(taskId),
  })
