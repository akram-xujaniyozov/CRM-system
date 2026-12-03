import { client as queryClient } from '@/app/providers/QueryProvider'
import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useCreate, type ErrorResponseDto } from '@/shared/lib/api'

import type {
  ChangePasswordRequestDto,
  ChangePasswordResponseDto,
} from '../types/dto'

export const useChangePassword = () => {
  const {
    mutate: changePasswordMutate,
    isPending,
    error,
  } = useCreate<
    ChangePasswordRequestDto,
    ChangePasswordResponseDto,
    ErrorResponseDto
  >(URLS.auth.changePassword)

  const changePasswordMe = (data: ChangePasswordRequestDto) => {
    changePasswordMutate(data, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.ME,
        })
      },
    })
  }

  return {
    changePasswordMe,
    isPending,
    error,
  }
}
