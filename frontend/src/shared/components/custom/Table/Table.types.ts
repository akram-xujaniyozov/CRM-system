import type { ColumnDef, SortingState } from '@tanstack/react-table'

export type SortType = 'asc' | 'desc'

export type ExternalSort = {
  key: string
  order: SortType
}

export type MetaType = {
  headerClass?: string
  cellClass?: string
  isSortable?: boolean
}

export type TableProps<T> = {
  columns: ColumnDef<T, unknown>[]
  data: T[]
  classNames?: {
    root?: string
    container?: string
    table?: string
    firstBodyCell?: string
    firstHeaderCell?: string
  }
  isLoading?: boolean
  select?: string[]
  setSelect?: (val: string[] | ((prev: string[]) => string[])) => void
  sorting?: SortingState
  onSortChange?: (sort: ExternalSort) => void
  isCheckboxVisible?: boolean
}
