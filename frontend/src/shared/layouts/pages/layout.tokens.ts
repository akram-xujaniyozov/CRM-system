export const pagesLayoutTokens = {
  root: 'flex min-w-0 flex-1 flex-col gap-5',
  header: 'flex flex-wrap items-start justify-between gap-3',
  titleWrap: 'flex flex-col gap-1',
  title: 'text-2xl font-semibold',
  description: 'text-sm text-dark-40',
  toolbar: 'flex flex-wrap items-center justify-between gap-3',
  toolbarLeft: 'flex min-w-0 flex-1 flex-wrap items-center gap-3',
  search: 'relative w-full sm:max-w-sm',
  searchIcon:
    'pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-dark-40',
  searchInput: 'bg-white pl-9',
  filters: 'flex flex-wrap items-center gap-2',
  actions: 'flex items-center gap-2',
  actionButton:
    'gap-2 [&_svg]:size-4 bg-green-50 text-white hover:bg-green-600 hover:text-white',
  table: 'relative min-w-0 overflow-x-auto rounded-lg border bg-white',
  bare: 'min-w-0',
  pagination: 'flex items-center justify-end',
}
