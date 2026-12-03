import { URLS } from '@/shared/constants'
import { useUpdatePatch, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import { invalidateUsers } from './invalidateUsers'
import type { UserResponseDto } from '../types/dto'

export const useActivateUser = () => {
  const { mutate, isPending, error } = useUpdatePatch<
    undefined,
    UserResponseDto,
    ErrorResponseDto
  >()

  const activateUser = (
    id: string,
    callbacks?: MutateCallbacks<UserResponseDto, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.users.activate(id), item: undefined },
      {
        onSuccess: (res) => {
          invalidateUsers()
          callbacks?.onSuccess?.(res)
        },
        onError: callbacks?.onError,
      },
    )
  }

  return { activateUser, isPending, error }
}
