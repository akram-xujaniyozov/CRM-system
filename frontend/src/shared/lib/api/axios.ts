import { create } from 'axios'

import {
  errorInterceptor,
  requestInterceptor,
  responseInterceptor,
} from './interceptors'

export const API = create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 30_000,
  withCredentials: true,
})

API.interceptors.request.use(requestInterceptor)
API.interceptors.response.use(responseInterceptor, errorInterceptor)
