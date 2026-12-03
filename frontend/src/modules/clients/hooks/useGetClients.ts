import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'
import type { ResponseDataWithPagination } from '@/shared/lib/api/types'
import { buildQueryString } from '@/shared/utils/buildQueryString'

import type { ClientResponseDto, ClientsQuery } from '../types/dto'

export const useGetClients = (query: ClientsQuery) => {
  const search = buildQueryString(query)
  const {
    data: clients,
    isPending,
    error,
    refetch,
  } = useGet<ResponseDataWithPagination<ClientResponseDto>>(
    QUERY_KEYS.CLIENTS.ALL(search),
    URLS.clients.getAll,
  )

  return {
    clients,
    isPending,
    error,
    refetch,
  }
}
