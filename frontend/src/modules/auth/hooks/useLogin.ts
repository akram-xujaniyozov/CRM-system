import { useNavigate } from 'react-router-dom'

import { URLS, ROUTES } from '@/shared/constants'
import { useCreate, type ErrorResponseDto } from '@/shared/lib/api'
import { useAuthStore } from '@/shared/store'

import type { LoginRequestDto, LoginResponseDto } from '../types/dto'

export const useLogin = () => {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  const {
    mutate: loginMutate,
    isPending,
    error,
  } = useCreate<LoginRequestDto, LoginResponseDto, ErrorResponseDto>(
    URLS.auth.login,
  )

  const login: (data: LoginRequestDto) => void = (data) => {
    loginMutate(data, {
      onSuccess: ({ accessToken, user }) => {
        setAuth(accessToken, user)
        navigate(ROUTES.DASHBOARD, { replace: true })
      },
    })
  }

  return {
    login,
    isPending,
    error,
  }
}
