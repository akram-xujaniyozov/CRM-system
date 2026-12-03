export type CommentFormProps = {
  initialValue?: string
  placeholder?: string
  submitLabel: string
  isPending?: boolean
  error?: string | null
  autoFocus?: boolean
  onSubmit: (text: string) => void
  onCancel?: () => void
}
