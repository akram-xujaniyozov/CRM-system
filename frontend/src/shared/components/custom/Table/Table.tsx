import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { Inbox } from 'lucide-react'

import {
  type MetaType,
  type TableProps,
  tableTokens as tokens,
} from '@/shared/components/custom/Table'
import { Typography } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

export function Table<T extends object>({
  classNames,
  columns,
  data,
  sorting = [],
  onSortChange,
  isLoading = false,
}: TableProps<T>) {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: true,
  })

  const handleSort = (columnId: string) => {
    const current = sorting.find((item) => item.id === columnId)
    const order = current?.desc ? 'asc' : 'desc'

    onSortChange?.({ key: columnId, order })
  }

  const { rows } = table.getRowModel()

  return (
    <div
      className={cn(
        tokens.root,
        !data.length && 'min-h-[400px]',
        classNames?.root,
      )}
    >
      {!isLoading && !data.length && (
        <div className={tokens.info}>
          <Inbox className="size-10 text-dark-30/50" />
          <Typography className={tokens.infoText}>
            Ma'lumot topilmadi
          </Typography>
        </div>
      )}

      <div className={cn(tokens.container, classNames?.container)}>
        <table className={cn(tokens.table, classNames?.table)}>
          <thead className={tokens.tableHeader}>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header, index) => {
                  const meta = header.column.columnDef.meta as MetaType

                  return (
                    <th
                      key={header.id}
                      colSpan={header.colSpan}
                      className={cn(
                        tokens.headerCell,
                        meta?.headerClass,
                        index === headerGroup.headers.length - 1 &&
                          'rounded-r-[10px]',
                        index === 0 && tokens.firstHeaderCell,
                        meta?.isSortable && 'cursor-pointer select-none',
                      )}
                      onClick={() =>
                        meta?.isSortable && handleSort(header.column.id)
                      }
                    >
                      <div className={tokens.headerText}>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                      </div>
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>

          <tbody>
            {!isLoading &&
              rows.map((row) => (
                <tr key={row.id} className={tokens.row}>
                  {row.getVisibleCells().map((cell, cellIndex, arr) => {
                    const meta = cell.column.columnDef.meta as MetaType

                    return (
                      <td
                        key={cell.id}
                        className={cn(
                          tokens.bodyCell,
                          cellIndex === arr.length - 1 && 'rounded-r-[10px]',
                          cellIndex === 0 && 'px-8',
                          meta?.cellClass,
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
