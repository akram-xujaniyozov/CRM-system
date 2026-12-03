export type ResetPasswordModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  userName: string
  isPending?: boolean
  submitError?: string | null
  onSubmit: (password: string) => void
}
