import type { ClientFormTypes } from './ClientModal.schema'

export type ClientModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: ClientFormTypes) => void | Promise<void>
  initialValues?: Partial<ClientFormTypes>
  mode?: 'create' | 'edit'
}
