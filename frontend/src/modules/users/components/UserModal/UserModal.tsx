import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { InputGroup } from '@/shared/components/custom'
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Headline,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui'
import { generatePassword } from '@/shared/utils/generatePassword'

import { userModalTokens as tokens } from './UserModal.tokens'
import type { UserModalProps } from './UserModal.types'
import { USER_ROLES, USER_ROLE_LABELS } from '../../constants'
import {
  createUserSchema,
  editUserSchema,
  userDefaultValues,
  type UserFormTypes,
} from '../../schemas/user.schema'
import { PasswordField } from '../PasswordField'

export const UserModal = ({
  open,
  onOpenChange,
  onSubmit,
  initialValues,
  mode = 'create',
  isPending,
  disableRole,
  submitError,
}: UserModalProps) => {
  const isCreate = mode === 'create'

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormTypes>({
    defaultValues: userDefaultValues,
    resolver: zodResolver(isCreate ? createUserSchema : editUserSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (!open) return
    reset({
      ...userDefaultValues,
      ...initialValues,
      ...(isCreate ? { password: generatePassword() } : {}),
    })
  }, [open, isCreate, initialValues, reset])

  const handleClose = (value: boolean) => {
    if (!value) reset(userDefaultValues)
    onOpenChange(value)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={tokens.content}>
        <DialogHeader>
          <DialogTitle asChild>
            <Headline variant="h4" weight="font-bold" className={tokens.title}>
              {isCreate ? 'Yangi foydalanuvchi' : 'Foydalanuvchini tahrirlash'}
            </Headline>
          </DialogTitle>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit((data) => onSubmit?.(data))}
          className={tokens.form}
        >
          {submitError && (
            <p role="alert" className={tokens.error}>
              {submitError}
            </p>
          )}

          <div className={tokens.fields}>
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="firstName"
                  label="Ism *"
                  placeholder="Ism"
                  status={errors.firstName ? 'error' : 'default'}
                  message={errors.firstName?.message}
                />
              )}
            />

            <Controller
              name="lastName"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="lastName"
                  label="Familiya *"
                  placeholder="Familiya"
                  status={errors.lastName ? 'error' : 'default'}
                  message={errors.lastName?.message}
                />
              )}
            />

            <div className={tokens.full}>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <InputGroup
                    {...field}
                    id="email"
                    type="email"
                    label="Email *"
                    placeholder="example@gmail.com"
                    disabled={!isCreate} // email tahrirlanmaydi (TZ)
                    status={errors.email ? 'error' : 'default'}
                    message={errors.email?.message}
                  />
                )}
              />
            </div>

            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="phone"
                  label="Telefon"
                  placeholder="+998901234567"
                  status={errors.phone ? 'error' : 'default'}
                  message={errors.phone?.message}
                />
              )}
            />

            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <div className={tokens.field}>
                  <label className={tokens.label}>Rol *</label>

                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={disableRole}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Rolni tanlang" />
                    </SelectTrigger>

                    <SelectContent>
                      {USER_ROLES.map((role) => (
                        <SelectItem key={role} value={role}>
                          {USER_ROLE_LABELS[role]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {disableRole && (
                    <p className={tokens.hint}>
                      O'z rolingizni o'zgartira olmaysiz.
                    </p>
                  )}
                </div>
              )}
            />

            {isCreate && (
              <div className={tokens.full}>
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <PasswordField
                      field={field}
                      error={errors.password?.message}
                    />
                  )}
                />
              </div>
            )}
          </div>

          <DialogFooter className={tokens.footer}>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
            >
              Bekor qilish
            </Button>
            <Button type="submit" variant="success" disabled={isPending}>
              {isCreate ? 'Yaratish' : 'Saqlash'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
