import { useCallback, useMemo, useState } from 'react'

import { useMe } from '@/modules/auth/hooks'
import { ConfirmDialog } from '@/shared/components/custom'
import { getErrorMessage } from '@/shared/utils'

import type { ApiError } from './useUserActions.types'
import {
  useActivateUser,
  useCreateUser,
  useDeactivateUser,
  useResetUserPassword,
  useUpdateUser,
} from '../../hooks'
import type { UserFormTypes } from '../../schemas/user.schema'
import type { UserResponseDto } from '../../types/dto'
import {
  toCreateUserDto,
  toUpdateUserDto,
  toUserFormValues,
} from '../../utils/user.mapper'
import { ResetPasswordModal } from '../ResetPasswordModal'
import { UserModal } from '../UserModal'

const fullName = (user: UserResponseDto | null) =>
  user ? `${user.firstName} ${user.lastName}` : ''

export const useUserActions = () => {
  const { user: me } = useMe()
  const { createUser, isPending: isCreating } = useCreateUser()
  const { updateUser, isPending: isUpdating } = useUpdateUser()
  const { activateUser, isPending: isActivating } = useActivateUser()
  const { deactivateUser, isPending: isDeactivating } = useDeactivateUser()
  const { resetUserPassword, isPending: isResetting } = useResetUserPassword()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<UserResponseDto | null>(null)
  const [statusUser, setStatusUser] = useState<UserResponseDto | null>(null)
  const [resetUser, setResetUser] = useState<UserResponseDto | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [statusError, setStatusError] = useState<string | null>(null)
  const [resetError, setResetError] = useState<string | null>(null)

  const initialValues = useMemo(
    () => (editingUser ? toUserFormValues(editingUser) : undefined),
    [editingUser],
  )
  const isEditingSelf = !!editingUser && editingUser.id === me?.id

  const openCreate = useCallback(() => {
    setEditingUser(null)
    setFormError(null)
    setIsModalOpen(true)
  }, [])

  const openEdit = useCallback((user: UserResponseDto) => {
    setEditingUser(user)
    setFormError(null)
    setIsModalOpen(true)
  }, [])

  const askToggle = useCallback((user: UserResponseDto) => {
    setStatusError(null)
    setStatusUser(user)
  }, [])

  const askReset = useCallback((user: UserResponseDto) => {
    setResetError(null)
    setResetUser(user)
  }, [])

  // Modal faqat muvaffaqiyatli saqlangandan keyin yopiladi
  const handleSubmit = (data: UserFormTypes) => {
    setFormError(null)
    const callbacks = {
      onSuccess: () => setIsModalOpen(false),
      onError: (e: ApiError) => setFormError(getErrorMessage(e)),
    }
    if (editingUser)
      updateUser(
        editingUser.id,
        toUpdateUserDto(data, isEditingSelf),
        callbacks,
      )
    else createUser(toCreateUserDto(data), callbacks)
  }

  const handleConfirmStatus = () => {
    if (!statusUser) return
    setStatusError(null)
    const callbacks = {
      onSuccess: () => setStatusUser(null),
      onError: (e: ApiError) => setStatusError(getErrorMessage(e)),
    }
    if (statusUser.isActive) deactivateUser(statusUser.id, callbacks)
    else activateUser(statusUser.id, callbacks)
  }

  const handleResetPassword = (password: string) => {
    if (!resetUser) return
    setResetError(null)
    resetUserPassword(
      resetUser.id,
      { password },
      {
        onSuccess: () => setResetUser(null),
        onError: (e) => setResetError(getErrorMessage(e)),
      },
    )
  }

  const dialogs = (
    <>
      <UserModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        mode={editingUser ? 'edit' : 'create'}
        initialValues={initialValues}
        isPending={isCreating || isUpdating}
        disableRole={isEditingSelf}
        submitError={formError}
        onSubmit={handleSubmit}
      />
      <ConfirmDialog
        open={!!statusUser}
        onOpenChange={(open) => !open && setStatusUser(null)}
        title={
          statusUser?.isActive
            ? 'Foydalanuvchini faolsizlantirish'
            : 'Foydalanuvchini faollashtirish'
        }
        description={
          statusUser?.isActive
            ? `«${fullName(statusUser)}» tizimga kira olmaydi va joriy sessiyasi darhol tugaydi. Unga biriktirilgan topshiriqlar saqlanadi, lekin boshqa xodimga qayta biriktirish kerak bo'ladi.`
            : `«${fullName(statusUser)}» yana tizimga kira oladi.`
        }
        confirmLabel={
          statusUser?.isActive ? 'Faolsizlantirish' : 'Faollashtirish'
        }
        confirmVariant={statusUser?.isActive ? 'destructive' : 'success'}
        isPending={isActivating || isDeactivating}
        error={statusError}
        onConfirm={handleConfirmStatus}
      />
      <ResetPasswordModal
        open={!!resetUser}
        onOpenChange={(open) => !open && setResetUser(null)}
        userName={fullName(resetUser)}
        isPending={isResetting}
        submitError={resetError}
        onSubmit={handleResetPassword}
      />
    </>
  )

  return { openCreate, openEdit, askToggle, askReset, dialogs }
}
