import type { TaskFormTypes } from '../../schemas/task.schema'
import type { TaskResponseDto } from '../../types/dto'

export type TaskModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Berilsa: tahrirlash rejimi. Berilmasa: yangi topshiriq */
  task?: TaskResponseDto | null
  isPending?: boolean
  /** Serverdan kelgan xato (masalan, mijoz o'chirilgan) */
  submitError?: string | null
  onSubmit: (data: TaskFormTypes) => void
}
