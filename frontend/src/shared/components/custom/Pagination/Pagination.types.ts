import type { LimitOptionsType } from '@/shared/types'

export type PaginationProps = {
  currentPageIndex: number
  totalPages: number
  totalItems: number
  limit: LimitOptionsType
  onPageChange: (page: number) => void
  onLimitChange: (value: string) => void
  className?: string
}

export type PaginationLimitOption = {
  label: string
  value: LimitOptionsType
}

export type ArrowButtonProps = {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}
