import { useMemo } from 'react'

import { Table } from '@/shared/components/custom'

import { getUserColumns } from './UsersTable.columns'
import type { UsersTableProps } from './UserTable.types'

export const UsersTable = ({
  data,
  isLoading,
  currentUserId,
  onView,
  onEdit,
  onToggleActive,
  onResetPassword,
}: UsersTableProps) => {
  const columns = useMemo(
    () =>
      getUserColumns({
        currentUserId,
        onView,
        onEdit,
        onToggleActive,
        onResetPassword,
      }),
    [currentUserId, onView, onEdit, onToggleActive, onResetPassword],
  )

  return <Table columns={columns} data={data} isLoading={isLoading} />
}
