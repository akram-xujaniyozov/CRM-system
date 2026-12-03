export type ClientDeleteModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  clientName?: string
  isPending?: boolean
  onConfirm: () => void
}
