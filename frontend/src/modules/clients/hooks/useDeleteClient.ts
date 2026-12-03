import { client as queryClient } from '@/app/providers/QueryProvider'
import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useDelete, type ErrorResponseDto } from '@/shared/lib/api'

import type { DeleteClientResponseDto } from '../types/dto'

export const useDeleteClient = () => {
  const {
    mutate: deleteClientMutate,
    isPending,
    error,
  } = useDelete<DeleteClientResponseDto, ErrorResponseDto>()

  const deleteClient = (id: string) => {
    deleteClientMutate(URLS.clients.delete(id), {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.CLIENTS.ROOT,
        })
      },
    })
  }

  return {
    deleteClient,
    isPending,
    error,
  }
}
