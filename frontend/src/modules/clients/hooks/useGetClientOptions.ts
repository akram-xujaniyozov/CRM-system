import { URLS, QUERY_KEYS, CLIENT_OPTIONS_PARAMS } from '@/shared/constants'
import { useGetSelect } from '@/shared/lib/api'
import type { ResponseDataWithPagination } from '@/shared/lib/api/types'

import type { ClientResponseDto } from '../types/dto'

export type ClientOption = { id: string; label: string }

type ClientOptionsData = { options: ClientOption[]; total: number }

const selectClientOptions = (
  data: ResponseDataWithPagination<ClientResponseDto>,
): ClientOptionsData => ({
  options: data.items.map((client) => ({
    id: client.id,
    label: client.companyName
      ? `${client.fullName} · ${client.companyName}`
      : client.fullName,
  })),
  total: data.total,
})

const EMPTY_OPTIONS: ClientOption[] = []

export const useGetClientOptions = (enabled = true) => {
  const { data, isPending, error, refetch } = useGetSelect<
    ResponseDataWithPagination<ClientResponseDto>,
    ClientOptionsData
  >(
    QUERY_KEYS.CLIENTS.OPTIONS,
    URLS.clients.getAll,
    selectClientOptions,
    CLIENT_OPTIONS_PARAMS,
    enabled,
    30_000,
  )

  return {
    clients: data?.options ?? EMPTY_OPTIONS,
    total: data?.total ?? 0,
    isPending,
    error,
    refetch,
  }
}
