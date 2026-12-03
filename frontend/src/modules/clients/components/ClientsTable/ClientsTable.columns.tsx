import type { ColumnDef } from '@tanstack/react-table'
import { Eye, Pencil, Trash2 } from 'lucide-react'

import { RowAction } from '@/shared/components/custom'
import type { TableColumnHandlers } from '@/shared/types'

import { clientsTableTokens as tokens } from './ClientsTable.tokens'
import type { ClientsTableProps } from './ClientsTable.types'
import type { ClientResponseDto } from '../../types/dto'

const dash = (value?: string | null) => value || '—'

type Handlers = TableColumnHandlers<
  ClientsTableProps,
  'onView' | 'onEdit' | 'onDelete'
>

export const getClientColumns = ({
  onView,
  onEdit,
  onDelete,
}: Handlers): ColumnDef<ClientResponseDto>[] => [
  { accessorKey: 'fullName', header: 'Mijoz', meta: { isSortable: true } },
  {
    accessorKey: 'companyName',
    header: 'Kompaniya',
    meta: { isSortable: true },
    cell: ({ row }) => dash(row.original.companyName),
  },
  {
    accessorKey: 'phone',
    header: 'Telefon raqami',
    meta: { isSortable: true },
  },
  {
    accessorKey: 'email',
    header: 'Email',
    meta: { isSortable: true },
    cell: ({ row }) => dash(row.original.email),
  },
  {
    accessorKey: 'address',
    header: 'Manzil',
    meta: { isSortable: true },
    cell: ({ row }) => dash(row.original.address),
  },
  {
    id: 'actions',
    header: () => null,
    cell: ({ row }) => (
      <div className={tokens.actions}>
        <RowAction
          label="Batafsil ko'rish"
          icon={Eye}
          onClick={() => onView(row.original)}
        />
        <RowAction
          label="Tahrirlash"
          icon={Pencil}
          onClick={() => onEdit(row.original)}
        />
        <RowAction
          label="O'chirish"
          icon={Trash2}
          onClick={() => onDelete(row.original)}
        />
      </div>
    ),
  },
]
