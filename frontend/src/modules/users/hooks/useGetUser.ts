import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGetOne } from '@/shared/lib/api'

import type { UserResponseDto } from '../types/dto'

export const useGetUser = (id?: string) => {
  const {
    data: user,
    isPending,
    error,
    refetch,
  } = useGetOne<UserResponseDto>(
    QUERY_KEYS.USERS.ONE(id ?? ''),
    URLS.users.getOne(id ?? ''),
    !!id,
  )

  return { user, isPending, error, refetch }
}
