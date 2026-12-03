import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Typography,
} from '@/shared/components/ui'

import type { ClientDeleteModalProps } from './ClientDeleteModal.types'

export const ClientDeleteModal = ({
  open,
  onOpenChange,
  clientName,
  isPending,
  onConfirm,
}: ClientDeleteModalProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Mijozni o'chirish</DialogTitle>
      </DialogHeader>

      <Typography>
        «{clientName}» o'chirilsinmi? Mijozning mavjud topshiriqlari saqlanadi,
        lekin unga yangi topshiriq biriktirib bo'lmaydi.
      </Typography>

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
          variant="destructive"
          disabled={isPending}
          onClick={onConfirm}
        >
          O'chirish
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
)
