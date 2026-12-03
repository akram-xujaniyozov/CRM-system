import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGetOne } from '@/shared/lib/api'

import type { ClientResponseDto } from '../types/dto'

export const useGetClient = (id: string) => {
  const {
    data: client,
    isPending,
    error,
  } = useGetOne<ClientResponseDto>(
    QUERY_KEYS.CLIENTS.DETAIL(id),
    URLS.clients.getOne(id),
    !!id,
  )

  return {
    client,
    isPending,
    error,
  }
}
