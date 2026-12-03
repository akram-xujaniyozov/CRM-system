import type { UserRole } from '../types/dto'

export const USER_ROLES: readonly UserRole[] = ['ADMIN', 'MANAGER', 'EMPLOYEE']

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: 'Administrator',
  MANAGER: 'Menejer',
  EMPLOYEE: 'Xodim',
}

export const USER_ROLE_FILTERS = [
  { label: 'Barcha rollar', value: '' },
  ...USER_ROLES.map((role) => ({ label: USER_ROLE_LABELS[role], value: role })),
]

export const USER_STATUS_FILTERS = [
  { label: 'Barcha holatlar', value: '' },
  { label: 'Faol', value: 'true' },
  { label: 'Faolsiz', value: 'false' },
]
