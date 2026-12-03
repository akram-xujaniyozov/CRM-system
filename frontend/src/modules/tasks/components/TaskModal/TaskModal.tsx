import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { useGetClientOptions } from '@/modules/clients'
import { useGetAssignableUsers } from '@/modules/users'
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui'

import { taskModalTokens as tokens } from './TaskModal.tokens'
import type { TaskModalProps } from './TaskModal.types'
import {
  TASK_PRIORITIES,
  TASK_PRIORITY_LABELS,
} from '../../constants/task.constants'
import {
  DESCRIPTION_MAX,
  getTaskSchema,
  taskDefaultValues,
  type TaskFormTypes,
} from '../../schemas/task.schema'
import { toTaskFormValues } from '../../utils/task.mapper'
import { todayInTashkent } from '../../utils/task.utils'

type Option = { id: string; label: string; disabled?: boolean }

type FieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  className?: string
  children: React.ReactNode
}

const Field = ({ id, label, error, hint, className, children }: FieldProps) => (
  <div className={[tokens.field, className].filter(Boolean).join(' ')}>
    <label htmlFor={id} className={tokens.label}>
      {label}
    </label>
    {children}
    {error ? (
      <p role="alert" className={tokens.error}>
        {error}
      </p>
    ) : (
      hint && <p className={tokens.hint}>{hint}</p>
    )}
  </div>
)

export const TaskModal = ({
  open,
  onOpenChange,
  task,
  isPending,
  submitError,
  onSubmit,
}: TaskModalProps) => {
  const isCreate = !task

  const resolver = useMemo(
    () => zodResolver(getTaskSchema(isCreate)),
    [isCreate],
  )

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormTypes>({
    defaultValues: taskDefaultValues,
    resolver,
    mode: 'onChange',
  })

  const clientsQuery = useGetClientOptions(open)
  const usersQuery = useGetAssignableUsers(open)

  useEffect(() => {
    if (open) reset(task ? toTaskFormValues(task) : taskDefaultValues)
  }, [open, task, reset])

  const handleClose = (value: boolean) => {
    if (!value) reset(taskDefaultValues)
    onOpenChange(value)
  }

  const clientOptions = useMemo<Option[]>(() => {
    const options: Option[] = [...clientsQuery.clients]

    const current = task?.client
    if (current && !options.some((option) => option.id === current.id)) {
      options.unshift({
        id: current.id,
        label: current.isDeleted
          ? `${current.fullName} (o'chirilgan)`
          : current.fullName,
        disabled: current.isDeleted,
      })
    }
    return options
  }, [clientsQuery.clients, task])

  const assigneeOptions = useMemo<Option[]>(() => {
    const options = usersQuery.assignableUsers.map((user) => ({
      id: user.id,
      label: `${user.firstName} ${user.lastName}`,
    }))
    const current = task?.assignedTo
    if (current && !options.some((option) => option.id === current.id)) {
      options.unshift({
        id: current.id,
        label: `${current.firstName} ${current.lastName}${current.isActive ? '' : ' (faolsiz)'}`,
        disabled: !current.isActive,
      } as Option)
    }
    return options
  }, [usersQuery.assignableUsers, task])

  const clientHint = clientsQuery.error
    ? "Mijozlarni yuklab bo'lmadi. Sahifani yangilab ko'ring."
    : !clientsQuery.isPending && clientOptions.length === 0
      ? "Mijozlar yo'q. Avval «Mijozlar» bo'limida mijoz yarating."
      : clientsQuery.total > clientsQuery.clients.length
        ? `Dastlabki ${clientsQuery.clients.length} ta mijoz ko'rsatilmoqda.`
        : undefined

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={tokens.content}>
        <DialogHeader>
          <DialogTitle asChild>
            <Headline variant="h4" weight="font-bold" className={tokens.title}>
              {isCreate ? 'Yangi topshiriq' : 'Topshiriqni tahrirlash'}
            </Headline>
          </DialogTitle>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit((data) => onSubmit(data))}
          className={tokens.form}
        >
          {submitError && (
            <Typography className={tokens.alert}>{submitError}</Typography>
          )}

          <div className={tokens.grid}>
            <div className={tokens.full}>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <InputGroup
                    {...field}
                    id="title"
                    label="Sarlavha *"
                    placeholder="Masalan: Mijoz bilan bog'lanish"
                    status={errors.title ? 'error' : 'default'}
                    message={errors.title?.message}
                  />
                )}
              />
            </div>

            <Field
              id="description"
              label="Tavsif"
              className={tokens.full}
              error={errors.description?.message}
              hint={`Ixtiyoriy, ${DESCRIPTION_MAX} belgigacha`}
            >
              <textarea
                {...register('description')}
                id="description"
                placeholder="Topshiriq tafsilotlari"
                aria-invalid={!!errors.description}
                className={tokens.textarea}
              />
            </Field>

            <Controller
              name="clientId"
              control={control}
              render={({ field }) => (
                <Field
                  id="clientId"
                  label="Mijoz *"
                  error={errors.clientId?.message}
                  hint={clientHint}
                >
                  <Select
                    value={field.value || ''}
                    onValueChange={field.onChange}
                    disabled={clientsQuery.isPending}
                  >
                    <SelectTrigger aria-invalid={!!errors.clientId}>
                      <SelectValue
                        placeholder={
                          clientsQuery.isPending
                            ? 'Yuklanmoqda...'
                            : 'Mijozni tanlang'
                        }
                      />
                    </SelectTrigger>

                    <SelectContent>
                      {clientOptions.map((option) => (
                        <SelectItem
                          key={option.id}
                          value={option.id}
                          disabled={option.disabled}
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />

            <Controller
              name="assignedToId"
              control={control}
              render={({ field }) => (
                <Field
                  id="assignedToId"
                  label="Ijrochi"
                  hint={
                    usersQuery.error
                      ? "Xodimlarni yuklab bo'lmadi."
                      : 'Ixtiyoriy, keyinroq ham biriktirish mumkin'
                  }
                >
                  <Select
                    value={field.value || ''}
                    onValueChange={field.onChange}
                    disabled={usersQuery.isPending}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          usersQuery.isPending
                            ? 'Yuklanmoqda...'
                            : 'Biriktirilmagan'
                        }
                      />
                    </SelectTrigger>

                    <SelectContent>
                      {assigneeOptions.map((option) => (
                        <SelectItem
                          key={option.id}
                          value={option.id}
                          disabled={option.disabled}
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />

            <Controller
              name="priority"
              control={control}
              render={({ field }) => (
                <Field
                  id="priority"
                  label="Ustuvorlik"
                  error={errors.priority?.message}
                >
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Ustuvorlikni tanlang" />
                    </SelectTrigger>

                    <SelectContent>
                      {TASK_PRIORITIES.map((priority) => (
                        <SelectItem key={priority} value={priority}>
                          {TASK_PRIORITY_LABELS[priority]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />

            <Controller
              name="dueDate"
              control={control}
              render={({ field }) => (
                <InputGroup
                  {...field}
                  id="dueDate"
                  type="date"
                  label="Muddat"
                  min={isCreate ? todayInTashkent() : undefined}
                  status={errors.dueDate ? 'error' : 'default'}
                  message={errors.dueDate?.message}
                />
              )}
            />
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
