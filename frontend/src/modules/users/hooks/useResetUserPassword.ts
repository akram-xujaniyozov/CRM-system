import { URLS } from '@/shared/constants'
import { useCreateByUrl, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import type { ResetUserPasswordRequestDto } from '../types/dto'

export const useResetUserPassword = () => {
  const { mutate, isPending, error } = useCreateByUrl<
    ResetUserPasswordRequestDto,
    undefined,
    ErrorResponseDto
  >()

  const resetUserPassword = (
    id: string,
    data: ResetUserPasswordRequestDto,
    callbacks?: MutateCallbacks<void, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.users.resetPassword(id), item: data },
      { onSuccess: callbacks?.onSuccess, onError: callbacks?.onError },
    )
  }

  return { resetUserPassword, isPending, error }
}
