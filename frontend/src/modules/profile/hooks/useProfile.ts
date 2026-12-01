/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ProfileResponseDto } from '../types/dto'
import { URLS, QUERY_KEYS } from '@/shared/constants/'
import { useGet } from '@/shared/lib/api'

export const useProfile = () => {
  const { data: profileData, isLoading: isProfileLoading } =
    useGet<ProfileResponseDto>([QUERY_KEYS.ME], URLS.auth.me)

  return {
    profileData,
    isProfileLoading,
  }
}
