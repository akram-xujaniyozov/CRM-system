import { URLS } from '@/shared/constants'
import { useCreate, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import { invalidateUsers } from './invalidateUsers'
import type { CreateUserRequestDto, UserResponseDto } from '../types/dto'

export const useCreateUser = () => {
  const { mutate, isPending, error } = useCreate<
    CreateUserRequestDto,
    UserResponseDto,
    ErrorResponseDto
  >(URLS.users.create)

  const createUser = (
    data: CreateUserRequestDto,
    callbacks?: MutateCallbacks<UserResponseDto, ErrorResponseDto>,
  ) => {
    mutate(data, {
      onSuccess: (res) => {
        invalidateUsers()
        callbacks?.onSuccess?.(res)
      },
      onError: callbacks?.onError,
    })
  }

  return { createUser, isPending, error }
}
