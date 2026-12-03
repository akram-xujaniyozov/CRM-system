import { client as queryClient } from '@/app/providers/QueryProvider'
import { URLS, QUERY_KEYS } from '@/shared/constants'
import {
  useCreate,
  type MutateCallbacks,
  type ErrorResponseDto,
} from '@/shared/lib/api'

import type {
  CreateClientRequestDto,
  CreateClientResponseDto,
  ClientResponseDto,
} from '../types/dto'

export const useCreateClient = () => {
  const {
    mutate: createClientMutate,
    isPending,
    error,
  } = useCreate<
    CreateClientRequestDto,
    CreateClientResponseDto,
    ErrorResponseDto
  >(URLS.clients.create)

  const createClient = (
    data: CreateClientRequestDto,
    callbacks?: MutateCallbacks<ClientResponseDto, ErrorResponseDto>,
  ) => {
    createClientMutate(data, {
      onSuccess: (res) => {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.CLIENTS.ROOT,
        })
        callbacks?.onSuccess?.(res)
      },
      onError: callbacks?.onError,
    })
  }

  return {
    createClient,
    isPending,
    error,
  }
}
