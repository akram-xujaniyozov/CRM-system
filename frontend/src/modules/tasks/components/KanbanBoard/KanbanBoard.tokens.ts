export const kanbanTokens = {
  root: 'flex flex-col gap-3',
  notice:
    'rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700',
  board: 'flex items-start gap-4 overflow-x-auto pb-4',
  column:
    'flex min-w-[16rem] flex-1 flex-col rounded-lg border bg-black/[.03] transition-all',
  columnAllowed: 'ring-2 ring-primary-10/40',
  columnMuted: 'opacity-50',
  columnOver: 'bg-primary-10/10',
  columnHeader: 'flex items-center justify-between gap-2 px-3 py-3',
  columnTitle: 'flex items-center gap-2 text-sm font-semibold',
  count: 'rounded-full bg-black/5 px-2 py-0.5 text-xs font-medium',
  columnBody:
    'flex max-h-[65vh] min-h-24 flex-col gap-2 overflow-y-auto px-2 pb-2',
  empty: 'py-6 text-center text-xs text-dark-40',
  loadMore:
    'mx-2 mb-2 rounded-md border bg-white py-2 text-sm hover:bg-black/[.02]',
  card: 'touch-manipulation select-none rounded-md border bg-white p-3 shadow-sm',
  cardDraggable: 'cursor-grab hover:shadow',
  cardLocked: 'cursor-pointer',
  cardGhost: 'opacity-40',
  cardOverlay: 'rotate-2 cursor-grabbing shadow-lg',
  cardTitle: 'line-clamp-2 text-sm font-medium',
  cardClient: 'mt-0.5 truncate text-xs text-dark-40',
  cardBadges: 'mt-2 flex flex-wrap items-center gap-1.5',
  cardFooter:
    'mt-3 flex items-center justify-between gap-2 text-xs text-dark-40',
  due: 'text-dark-40',
  dueOverdue: 'font-medium text-red-600',
  avatar:
    'flex size-6 items-center justify-center rounded-full bg-green-40 text-[10px] font-medium text-white',
  skeleton: 'h-20 animate-pulse rounded-md bg-black/5',
}
