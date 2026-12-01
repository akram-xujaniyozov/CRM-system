/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { useCallback } from 'react'

type DropdownOption = {
  label: string
  value: string
}

export const useOption = (
  options: DropdownOption[]
): ((value: string) => DropdownOption | undefined) => {
  return useCallback(
    (value: string) => options.find((item) => item.value === value),
    [options]
  )
}
