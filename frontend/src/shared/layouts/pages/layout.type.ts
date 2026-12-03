import type React from 'react'

export type PageLayoutProps = {
  title: string
  description?: string
  search?: {
    value: string
    onChange: (value: string) => void
    placeholder?: string
  }
  actionLabel?: string
  onAction?: () => void
  bare?: boolean
  filters?: React.ReactNode
  extraActions?: React.ReactNode
  pagination?: React.ReactNode
  dialog?: React.ReactNode
  children: React.ReactNode
}
