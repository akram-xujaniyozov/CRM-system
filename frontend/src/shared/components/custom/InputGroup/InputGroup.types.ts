/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ComponentProps } from 'react'

export type InputGroupProps = {
  label?: string
  status?: 'default' | 'error' | 'success'
  message?: string
} & ComponentProps<'input'>

export type InputGroupTokens = {
  root: string
  message: string
}
