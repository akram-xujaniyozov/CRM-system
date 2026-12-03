import { KeyRound, Pencil, UserCheck, UserX } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { useMe } from '@/modules/auth'
import { TaskSheet } from '@/modules/tasks'
import { Button, Typography } from '@/shared/components/ui'
import { ROUTES } from '@/shared/constants'
import {
  DetailField,
  DetailLayout,
  DetailSection,
} from '@/shared/layouts/page-detail'
import { formatDateTime } from '@/shared/utils'

import {
  PasswordPendingBadge,
  UserRoleBadge,
  UserStatusBadge,
  UserTasks,
  useUserActions,
} from '../../components'
import { useGetUser } from '../../hooks'

export const UserPage = () => {
  const navigate = useNavigate()
  const { userId } = useParams<{ userId: string }>()
  const { user: me } = useMe()
  const { user, isPending, error } = useGetUser(userId)
  const actions = useUserActions()
  const [sheetTaskId, setSheetTaskId] = useState<string | null>(null)

  const goBack = () => navigate(ROUTES.USERS)

  if (isPending) {
    return (
      <div className="flex flex-col gap-4">
        <div className="h-8 w-64 animate-pulse rounded-md bg-black/5" />
        <div className="h-64 animate-pulse rounded-lg bg-black/5" />
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="flex flex-col items-start gap-3">
        <Typography>
          Foydalanuvchi topilmadi yoki uni ko'rish huquqingiz yo'q.
        </Typography>
        <Button variant="outline" onClick={goBack}>
          Orqaga
        </Button>
      </div>
    )
  }

  const isSelf = user.id === me?.id

  return (
    <DetailLayout
      title={`${user.firstName} ${user.lastName}`}
      subtitle={user.email}
      badge={
        <>
          <UserRoleBadge role={user.role} />
          <UserStatusBadge isActive={user.isActive} />
        </>
      }
      onBack={goBack}
      actions={
        <>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => actions.openEdit(user)}
          >
            <Pencil className="size-4" /> Tahrirlash
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => actions.askReset(user)}
          >
            <KeyRound className="size-4" /> Parolni tiklash
          </Button>
          {!isSelf && (
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => actions.askToggle(user)}
            >
              {user.isActive ? (
                <UserX className="size-4" />
              ) : (
                <UserCheck className="size-4" />
              )}
              {user.isActive ? 'Faolsizlantirish' : 'Faollashtirish'}
            </Button>
          )}
        </>
      }
      info={
        <>
          <DetailField label="Email" value={user.email} />
          <DetailField label="Telefon" value={user.phone} />
          <DetailField label="Rol" value={<UserRoleBadge role={user.role} />} />
          <DetailField
            label="Holat"
            value={
              <span className="flex flex-wrap items-center gap-2">
                <UserStatusBadge isActive={user.isActive} />
                {user.mustChangePassword && <PasswordPendingBadge />}
              </span>
            }
          />
          <DetailField
            label="Qo'shilgan sana"
            value={formatDateTime(user.createdAt)}
          />
          <DetailField
            label="Oxirgi yangilanish"
            value={formatDateTime(user.updatedAt)}
          />
        </>
      }
      dialog={
        <>
          {actions.dialogs}
          <TaskSheet
            taskId={sheetTaskId}
            onClose={() => setSheetTaskId(null)}
          />
        </>
      }
    >
      {user.role !== 'ADMIN' && (
        <DetailSection
          title={
            user.role === 'EMPLOYEE'
              ? 'Biriktirilgan topshiriqlar'
              : 'Yaratgan topshiriqlari'
          }
        >
          <UserTasks user={user} onOpen={setSheetTaskId} />
        </DetailSection>
      )}
    </DetailLayout>
  )
}
