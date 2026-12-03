import { URLS } from '@/shared/constants'
import { useUpdatePatch, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import { invalidateUsers } from './invalidateUsers'
import type { UpdateUserRequestDto, UserResponseDto } from '../types/dto'

export const useUpdateUser = () => {
  const { mutate, isPending, error } = useUpdatePatch<
    UpdateUserRequestDto,
    UserResponseDto,
    ErrorResponseDto
  >()

  const updateUser = (
    id: string,
    data: UpdateUserRequestDto,
    callbacks?: MutateCallbacks<UserResponseDto, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.users.update(id), item: data },
      {
        onSuccess: (res) => {
          invalidateUsers()
          callbacks?.onSuccess?.(res)
        },
        onError: callbacks?.onError,
      },
    )
  }

  return { updateUser, isPending, error }
}
