import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm, type SubmitHandler } from 'react-hook-form'

import { InputGroup } from '@/shared/components/custom'
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Headline,
  Typography,
} from '@/shared/components/ui'

import {
  clientSchema,
  clientDefaultValues as defaultValues,
} from './ClientModal.schema'
import type { ClientFormTypes } from './ClientModal.schema'
import { clientModalTokens as tokens } from './ClientModal.tokens'
import type { ClientModalProps } from './ClientModal.types'

export const ClientModal = ({
  open,
  onOpenChange,
  onSubmit,
  initialValues,
  mode = 'create',
}: ClientModalProps) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClientFormTypes>({
    defaultValues: {
      ...defaultValues,
      ...initialValues,
    },
    resolver: zodResolver(clientSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (open) {
      reset({
        ...defaultValues,
        ...initialValues,
      })
    }
  }, [open, initialValues, reset])

  const handleClose = (value: boolean) => {
    if (!value) {
      reset(defaultValues)
    }

    onOpenChange(value)
  }

  const handleOnSubmit: SubmitHandler<ClientFormTypes> = (data) => {
    onSubmit?.({
      ...data,
      companyName: data.companyName || '',
      email: data.email || '',
      address: data.address || '',
      description: data.description || '',
    })
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={tokens.content}>
        <DialogHeader>
          <DialogTitle asChild>
            <Headline variant="h4" weight="font-bold" className={tokens.title}>
              {mode === 'create' ? 'Yangi mijoz' : 'Mijozni tahrirlash'}
            </Headline>
          </DialogTitle>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit(handleOnSubmit)}
          className={tokens.form}
        >
          <div className={tokens.fields}>
            <Controller
              name="fullName"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="fullName"
                  label="To'liq ism *"
                  placeholder="Ism familiya"
                  status={errors.fullName ? 'error' : 'default'}
                  message={errors.fullName?.message}
                />
              )}
            />

            <Controller
              name="companyName"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="companyName"
                  label="Kompaniya"
                  placeholder="Kompaniya nomi"
                />
              )}
            />

            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="phone"
                  label="Telefon *"
                  placeholder="+998901234567"
                  status={errors.phone ? 'error' : 'default'}
                  message={errors.phone?.message}
                />
              )}
            />

            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="email"
                  type="email"
                  label="Email"
                  placeholder="example@gmail.com"
                  status={errors.email ? 'error' : 'default'}
                  message={errors.email?.message}
                />
              )}
            />
          </div>

          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <div className={tokens.field}>
                <Typography className={tokens.label}>Manzil</Typography>

                <textarea
                  {...field}
                  id="address"
                  placeholder="Mijoz manzili"
                  className={tokens.textarea}
                />
              </div>
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <div className={tokens.field}>
                <Typography className={tokens.label}>Izoh</Typography>

                <textarea
                  {...field}
                  id="description"
                  placeholder="Mijoz haqida qo'shimcha ma'lumot"
                  className={tokens.textarea}
                />
              </div>
            )}
          />

          <DialogFooter className={tokens.footer}>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
            >
              Bekor qilish
            </Button>

            <Button type="submit" variant="success" disabled={isSubmitting}>
              {mode === 'create' ? 'Yaratish' : 'Saqlash'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
