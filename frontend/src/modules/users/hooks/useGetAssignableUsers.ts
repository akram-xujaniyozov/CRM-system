import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'

import type { AssignableUserDto } from '../types/dto'

export const useGetAssignableUsers = (enabled = true) => {
  const {
    data: assignableUsers,
    isPending,
    error,
  } = useGet<AssignableUserDto[]>(
    QUERY_KEYS.USERS.ASSIGNABLE,
    URLS.users.assignable,
    { enabledLoad: enabled, staleTime: 60_000 },
  )

  return { assignableUsers: assignableUsers ?? [], isPending, error }
}
