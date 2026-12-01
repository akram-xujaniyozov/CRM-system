/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { PasswordInputTokens } from './PasswordInput.types'

export const passwordInputTokens: PasswordInputTokens = {
  root: 'flex flex-col gap-3',
  inputWrapper: 'relative',
  input: 'pr-10',
  toggle:
    'absolute right-3 top-1/2 -translate-y-1/2 text-dark-10 transition-colors hover:text-dark-30 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:hover:text-neutral-10',
  icon: 'size-4',
  message: 'text-sm text-red-40 dark:text-red-30',
}
