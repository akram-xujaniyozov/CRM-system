/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ComponentProps } from 'react'

export type PasswordInputProps = {
  label?: string
  status?: 'default' | 'error' | 'success'
  message?: string
} & Omit<ComponentProps<'input'>, 'type'>

export type PasswordInputTokens = {
  root: string
  inputWrapper: string
  input: string
  toggle: string
  icon: string
  message: string
}
