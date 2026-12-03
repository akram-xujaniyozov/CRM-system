import { client as queryClient } from '@/app/providers/QueryProvider'
import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useCreateByUrl, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import type { ClientResponseDto } from '../types/dto'

export const useRestoreClient = () => {
  const { mutate, isPending, error } = useCreateByUrl<
    undefined,
    ClientResponseDto,
    ErrorResponseDto
  >()

  const restoreClient = (
    id: string,
    callbacks?: MutateCallbacks<ClientResponseDto, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.clients.restore(id), item: undefined },
      {
        onSuccess: (res) => {
          queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CLIENTS.ROOT })
          callbacks?.onSuccess?.(res)
        },
        onError: callbacks?.onError,
      },
    )
  }

  return { restoreClient, isPending, error }
}
