import type { PasswordFormTypes } from './PasswordModal.schema'

export type PasswordModalProps = {
  open: boolean
  onOpenChange?: (open: boolean) => void
  onSubmit?: (data: PasswordFormTypes) => void
  preventClose?: boolean
  closeOnSubmit?: boolean
}

export type PasswordModalTokens = {
  content: string
  title: string
  form: string
  footer: string
}
