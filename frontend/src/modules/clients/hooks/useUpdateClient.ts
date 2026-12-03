import { client as queryClient } from '@/app/providers/QueryProvider'
import { URLS, QUERY_KEYS } from '@/shared/constants'
import {
  useUpdatePatch,
  type MutateCallbacks,
  type ErrorResponseDto,
} from '@/shared/lib/api'

import type {
  ClientResponseDto,
  UpdateClientRequestDto,
  UpdateClientResponseDto,
} from '../types/dto'

export const useUpdateClient = () => {
  const {
    mutate: updateClientMutate,
    isPending,
    error,
  } = useUpdatePatch<
    UpdateClientRequestDto,
    UpdateClientResponseDto,
    ErrorResponseDto
  >()

  const updateClient = (
    id: string,
    data: UpdateClientRequestDto,
    callbacks?: MutateCallbacks<ClientResponseDto, ErrorResponseDto>,
  ) => {
    updateClientMutate(
      {
        url: URLS.clients.update(id),
        item: data,
      },
      {
        onSuccess: (res) => {
          queryClient.invalidateQueries({
            queryKey: QUERY_KEYS.CLIENTS.ROOT,
          })

          queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.CLIENTS.DETAIL(id)],
          })
          callbacks?.onSuccess?.(res)
        },
        onError: callbacks?.onError,
      },
    )
  }

  return {
    updateClient,
    isPending,
    error,
  }
}
