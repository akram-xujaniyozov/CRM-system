import { useMemo } from 'react'

import { Table } from '@/shared/components/custom'

import { getClientColumns } from './ClientsTable.columns'
import type { ClientsTableProps } from './ClientsTable.types'

export const ClientsTable = ({
  data,
  isLoading,
  onView,
  onEdit,
  onDelete,
}: ClientsTableProps) => {
  const columns = useMemo(
    () => getClientColumns({ onView, onEdit, onDelete }),
    [onView, onEdit, onDelete],
  )

  return <Table columns={columns} data={data} isLoading={isLoading} />
}
