export const commentsTokens = {
  root: 'flex min-h-0 flex-1 flex-col',
  list: 'flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5',
  empty: 'py-10 text-center text-sm text-dark-40',
  error:
    'flex flex-col items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700',
  skeleton: 'h-16 animate-pulse rounded-md bg-black/5',
  composer: 'shrink-0 border-t bg-white p-4',
  item: {
    root: 'flex gap-3',
    avatar:
      'flex size-8 shrink-0 items-center justify-center rounded-full bg-green-40 text-xs font-medium text-white',
    body: 'min-w-0 flex-1',
    head: 'flex items-start justify-between gap-2',
    meta: 'flex min-w-0 flex-wrap items-baseline gap-x-2 text-sm',
    author: 'font-medium',
    time: 'text-xs text-dark-40',
    actions: 'flex shrink-0 items-center',
    action: 'size-7 p-0 text-dark-40 [&_svg]:size-4',
    text: 'mt-1 whitespace-pre-wrap break-words text-sm',
    confirm:
      'mt-2 flex flex-wrap items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700',
    error: 'mt-1 text-xs text-red-600',
  },
  form: {
    root: 'flex flex-col gap-2',
    textarea:
      'min-h-20 w-full resize-y rounded-md border bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary-10/40 disabled:opacity-60',
    footer: 'flex flex-wrap items-center justify-between gap-2',
    counter: 'text-xs text-dark-40',
    counterOver: 'text-xs text-red-600',
    hint: 'hidden text-xs text-dark-40 sm:inline',
    buttons: 'flex items-center gap-2',
    error: 'text-xs text-red-600',
  },
}
