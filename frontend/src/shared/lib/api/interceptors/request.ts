/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/shared/store'

export const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  const { token } = useAuthStore.getState()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
}
