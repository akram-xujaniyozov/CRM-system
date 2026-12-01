/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { PasswordFormTypes } from './PasswordModal.schema'

export type PasswordModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: PasswordFormTypes) => void
}

export type PasswordModalTokens = {
  content: string
  title: string
  form: string
  footer: string
}
