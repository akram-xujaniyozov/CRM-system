import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'
import type { ResponseDataWithPagination } from '@/shared/lib/api/types'
import { buildQueryString } from '@/shared/utils/buildQueryString'

import type { UserResponseDto } from '../types/dto'

export type UsersQuery = {
  q: string
  role: string
  is_active: string
  limit: number
  offset: number
}

export const useGetUsers = (query: UsersQuery) => {
  const search = buildQueryString(query)

  const {
    data: users,
    isPending,
    error,
    refetch,
  } = useGet<ResponseDataWithPagination<UserResponseDto>>(
    QUERY_KEYS.USERS.ALL(search),
    URLS.users.getAll,
  )

  return { users, isPending, error, refetch }
}
