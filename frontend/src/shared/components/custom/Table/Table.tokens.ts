export const tableTokens = {
  root: 'flex flex-col flex-1 min-h-0 h-full justify-between bg-sidebar-10 transition-all duration-500 ease-in-out',
  container: 'flex-1 overflow-auto [scrollbar-gutter:stable]',
  table: 'w-full border-none ',
  tableHeader:
    'sticky top-0 z-40 bg-gray-50 rounded-[10px] after:content-[""] after:block after:h-2.5 after:bg-sidebar-10',
  firstHeaderCell: 'pl-8 py-3 rounded-l-[10px]',
  headerCell:
    'px-2 py-3 text-left text-sm font-semibold font-mono text-dark-50',
  firstBodyCell: 'px-8 py-3 rounded-l-[10px] leading-none',
  bodyCell: 'px-2 py-3 text-sm text-gray-700 leading-none',
  row: 'border-b border-gray-30 cursor-pointer',
  emptyRow: 'h-11 border-b border-dark-40/[.20]',
  headerText: 'flex items-center gap-1',
  sortIcon: 'transition-transform duration-200 fill-dark-50 size-4',
  info: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-1 items-center justify-center',
  infoText: 'text-sm font-semibold text-dark-40/50 font-mono',
}
