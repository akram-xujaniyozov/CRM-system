export type ConfirmDialogProps = {
  open: boolean
  confirmVariant?: 'destructive' | 'success'
  error?: string | null
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel?: string
  isPending?: boolean
  onConfirm: () => void
}
