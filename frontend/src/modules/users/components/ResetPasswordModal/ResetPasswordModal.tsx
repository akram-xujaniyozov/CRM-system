import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'

import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui'
import { generatePassword } from '@/shared/utils/generatePassword'

import type { ResetPasswordModalProps } from './ResetPasswordModal.types'
import {
  resetPasswordSchema,
  type ResetPasswordFormTypes,
} from '../../schemas/user.schema'
import { PasswordField } from '../PasswordField'

export const ResetPasswordModal = ({
  open,
  onOpenChange,
  userName,
  isPending,
  submitError,
  onSubmit,
}: ResetPasswordModalProps) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ResetPasswordFormTypes>({
    defaultValues: { password: '' },
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (open) reset({ password: generatePassword() })
  }, [open, reset])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Parolni tiklash: {userName}</DialogTitle>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit((data) => onSubmit(data.password))}
          className="flex flex-col gap-4"
        >
          {submitError && (
            <p
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {submitError}
            </p>
          )}

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <PasswordField field={field} error={errors.password?.message} />
            )}
          />

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Bekor qilish
            </Button>
            <Button type="submit" variant="success" disabled={isPending}>
              Parolni tiklash
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
