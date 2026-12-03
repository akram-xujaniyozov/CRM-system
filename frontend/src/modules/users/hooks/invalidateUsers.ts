import { client as queryClient } from '@/app/providers/QueryProvider'
import { QUERY_KEYS } from '@/shared/constants'

export const invalidateUsers = () => {
  queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.ROOT })
  queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.ASSIGNABLE })
}
