import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Typography,
} from '@/shared/components/ui'

import type { ConfirmDialogProps } from './ConfirmDialog.types'

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "O'chirish",
  isPending,
  onConfirm,
  confirmVariant = 'destructive',
  error = '',
}: ConfirmDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
      </DialogHeader>
      <Typography>{description}</Typography>
      {error && (
        <Typography variant="span" className="text-sm text-destructive">
          {error}
        </Typography>
      )}
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
        >
          Bekor qilish
        </Button>
        <Button
          type="button"
          variant={confirmVariant}
          disabled={isPending}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
)
