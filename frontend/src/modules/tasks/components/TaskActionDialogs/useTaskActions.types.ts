import type { getErrorMessage } from '@/shared/utils'

export type ApiError = Parameters<typeof getErrorMessage>[0]
