/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type {
  ChangePasswordRequestDto,
  ChangePasswordResponseDto,
} from '../types/dto'
import { URLS } from '@/shared/constants/'
import { useUpdatePatch } from '@/shared/lib/api'

export const usePasswordProfile = () => {
  const { mutate: updateMutation } = useUpdatePatch<
    ChangePasswordRequestDto,
    ChangePasswordResponseDto
  >()

  const changePasswordProfile = (data: ChangePasswordRequestDto) => {
    return updateMutation(
      { url: URLS.auth.changePassword, item: data },
      {
        onSuccess: (response) => {
          if (response.status === 200) {
            console.log('Update password succesfully!')
          }
        },
        onError: () => {
          console.log('Update password unsuccesfully!')
        },
      }
    )
  }

  return {
    changePasswordProfile,
  }
}
