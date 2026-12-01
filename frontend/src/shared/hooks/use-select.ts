/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { useMemo } from 'react'
import type { LangValue } from '@/shared/lib/api'
import type { SelectOption } from '@/shared/types'

type ItemType = { id: string; name: LangValue }

export const useSelect = <T extends { data: ItemType[] } | undefined>(
  response: T
): SelectOption[] => {
  return useMemo(() => {
    const option = response?.data ?? []
    return option.map((item: ItemType) => ({
      value: item.id,
      label: item.name.ru,
    }))
  }, [response])
}
