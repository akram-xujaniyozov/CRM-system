// components/UsersTable/UsersTable.columns.tsx
import type { ColumnDef } from '@tanstack/react-table'
import { Eye, KeyRound, Pencil, UserCheck, UserX } from 'lucide-react'

import { RowAction } from '@/shared/components/custom'
import type { TableColumnHandlers } from '@/shared/types'
import { formatDate } from '@/shared/utils'

import type { UsersTableProps } from './UserTable.types'
import type { UserResponseDto } from '../../types/dto'
import {
  PasswordPendingBadge,
  UserRoleBadge,
  UserStatusBadge,
} from '../UserBadges'

type Handlers = TableColumnHandlers<
  UsersTableProps,
  'currentUserId' | 'onView' | 'onEdit' | 'onToggleActive' | 'onResetPassword'
>

export const getUserColumns = ({
  currentUserId,
  onView,
  onEdit,
  onToggleActive,
  onResetPassword,
}: Handlers): ColumnDef<UserResponseDto>[] => [
  {
    id: 'fullName',
    accessorFn: (user) => `${user.firstName} ${user.lastName}`,
    header: 'Foydalanuvchi',
    meta: { isSortable: true },
    cell: ({ row }) => (
      <div className="flex min-w-0 flex-col">
        <span className="truncate font-medium">
          {row.original.firstName} {row.original.lastName}
          {row.original.id === currentUserId && (
            <span className="ms-2 text-xs text-dark-40">(siz)</span>
          )}
        </span>
        <span className="truncate text-xs text-dark-40">
          {row.original.email}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'phone',
    header: 'Telefon raqami',
    meta: { isSortable: true },
    cell: ({ row }) => row.original.phone || '—',
  },
  {
    accessorKey: 'role',
    header: 'Rol',
    meta: { isSortable: true },
    cell: ({ row }) => <UserRoleBadge role={row.original.role} />,
  },
  {
    accessorKey: 'isActive',
    header: 'Holat',
    cell: ({ row }) => (
      <div className="flex flex-wrap items-center gap-2">
        <UserStatusBadge isActive={row.original.isActive} />
        {row.original.mustChangePassword && <PasswordPendingBadge />}
      </div>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: "Qo'shilgan sana",
    meta: { isSortable: true },
    cell: ({ row }) => formatDate(row.original.createdAt),
  },
  {
    id: 'actions',
    header: () => null,
    cell: ({ row }) => {
      const user = row.original
      const isSelf = user.id === currentUserId

      return (
        <div className="flex justify-end gap-2 pe-8">
          <RowAction
            label="Batafsil ko'rish"
            icon={Eye}
            onClick={() => onView(user)}
          />
          <RowAction
            label="Tahrirlash"
            icon={Pencil}
            onClick={() => onEdit(user)}
          />
          <RowAction
            label="Parolni tiklash"
            icon={KeyRound}
            onClick={() => onResetPassword(user)}
          />
          {!isSelf && (
            <RowAction
              label={user.isActive ? 'Faolsizlantirish' : 'Faollashtirish'}
              icon={user.isActive ? UserX : UserCheck}
              onClick={() => onToggleActive(user)}
            />
          )}
        </div>
      )
    },
  },
]
