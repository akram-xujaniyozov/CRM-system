import { useMemo } from 'react'

import { Table } from '@/shared/components/custom'

import { getTaskColumns, type TaskColumnHandlers } from './TasksTable.columns'
import type { TaskResponseDto } from '../../types/dto'

type TasksTableProps = TaskColumnHandlers & {
  data: TaskResponseDto[]
  isLoading?: boolean
}

export const TasksTable = ({
  data,
  isLoading,
  user,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}: TasksTableProps) => {
  const columns = useMemo(
    () => getTaskColumns({ user, onView, onEdit, onDelete, onStatusChange }),
    [user, onView, onEdit, onDelete, onStatusChange],
  )
  return <Table columns={columns} data={data} isLoading={isLoading} />
}
