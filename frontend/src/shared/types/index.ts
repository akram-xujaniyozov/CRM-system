import type React from 'react'

import type { Permission } from '../config/permissions'

export type SelectOption = {
  label: string
  value: string
}

export type StatusSelectMessageType =
  'success' | 'danger' | 'warning' | 'info' | 'default'

export type StatusSelectOptionsType = SelectOption & {
  status?: StatusSelectMessageType
}

export type StatusProps = {
  text: string
  variant?: StatusSelectMessageType
  className?: string
}

export type LimitOptionsType = '10' | '20' | '50' | '100'

export enum KeyLocalStorage {
  REFRESH_TOKEN = 'refresh',
  ACCESS_TOKEN = 'access',
}

export type LanguageValueType = 'en' | 'ru' | 'uz'

export type ModalPropsType = {
  open: boolean
  onClose: () => void
  mode?: 'add' | 'edit'
}

export type SidebarItemsType = {
  title: string
  path: string
  icon: React.ReactNode
  permission: Permission
}

export type TableColumnHandlers<TProps, TKeys extends keyof TProps> = Pick<
  TProps,
  TKeys
>
