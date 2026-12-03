import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'

import type { MeResponseDto } from '../types/dto'

export const useMe = () => {
  const {
    data: user,
    isPending,
    error,
  } = useGet<MeResponseDto>(QUERY_KEYS.ME, URLS.auth.me)

  return {
    user,
    isPending,
    error,
  }
}
