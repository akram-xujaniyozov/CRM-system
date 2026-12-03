import type { UserFormTypes } from '../../schemas/user.schema'

export type UserModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: UserFormTypes) => void
  initialValues?: Partial<UserFormTypes>
  mode?: 'create' | 'edit'
  isPending?: boolean
  /** Admin o'z rolini o'zgartira olmaydi */
  disableRole?: boolean
  /** Serverdan kelgan xato (masalan, email band) */
  submitError?: string | null
}
