import type { AxiosError } from 'axios'

import type { SelectOption, StatusSelectMessageType } from '@/shared/types'

export type EditData<T> = {
  url: string
  item: T
}

export type LangValue = {
  uz: string
  ru: string
  en: string
}

export type TranslateData = Record<string, LangValue>

export type PaginationType = {
  total: number
  limit: number
  offset: number
  totalPages: number
}

export type ResponseData<T> = {
  items: T[]
}

export type ResponseDataWithPagination<T> = {
  items: T[]
  total: number
  limit: number
  offset: number
  totalPages: number
}

export type DeleteType = {
  message: string
}

export type EnabledQuery = {
  enabledLoad?: boolean
  staleTime?: number
  params?: Record<string, string>
}

export type EnumsStatusType = SelectOption & {
  status: StatusSelectMessageType
}

export type ErrorResponseDto = {
  message: string
  statusCode: number
}

export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE'

export type TokenResponseDto = {
  accessToken: string
}

export type MutateCallbacks<TData = unknown, TError = Error> = {
  onSuccess?: (data: TData) => void
  onError?: (error: AxiosError<TError>) => void
}
