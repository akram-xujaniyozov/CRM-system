/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ReactNode } from 'react'

export type DropdownItemType = {
  label: string
  icon?: ReactNode
  shortcut?: string
  disabled?: boolean
  className?: string
  onClick?: () => void
  items?: DropdownItemType[]
}

export type DropdownGroupType = {
  label?: string
  items: DropdownItemType[]
}

export type DropdownProps = {
  trigger: ReactNode
  groups: DropdownGroupType[]
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'right' | 'bottom' | 'left'
  className?: string
}

export type DropdownTokens = {
  item: string
  group: string
}
