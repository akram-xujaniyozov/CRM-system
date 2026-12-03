import { Typography } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

import { USER_ROLE_LABELS } from '../../constants'
import type { UserRole } from '../../types/dto'

const base =
  'inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium'

const roleTone: Record<UserRole, string> = {
  ADMIN: 'bg-purple-50 text-purple-700',
  MANAGER: 'bg-blue-50 text-blue-700',
  EMPLOYEE: 'bg-slate-100 text-slate-700',
}

export const UserRoleBadge = ({ role }: { role: UserRole }) => (
  <Typography variant="span" className={cn(base, roleTone[role])}>
    {USER_ROLE_LABELS[role]}
  </Typography>
)

export const UserStatusBadge = ({ isActive }: { isActive: boolean }) => (
  <Typography
    variant="span"
    className={cn(
      base,
      isActive ? 'bg-green-50 text-white' : 'bg-red-50 text-white',
    )}
  >
    {isActive ? 'Faol' : 'Faolsiz'}
  </Typography>
)

export const PasswordPendingBadge = () => (
  <Typography variant="span" className={cn(base, 'bg-amber-50 text-amber-700')}>
    Parol almashtirilmagan
  </Typography>
)
