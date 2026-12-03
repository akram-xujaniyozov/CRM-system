const control =
  'w-full rounded-md border bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary-10/40 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-red-500'

export const taskModalTokens = {
  content: 'max-h-[90vh] overflow-y-auto sm:max-w-2xl',
  title: 'text-xl',
  form: 'flex flex-col gap-4',
  grid: 'grid grid-cols-1 gap-4 sm:grid-cols-2',
  full: 'sm:col-span-2',
  field: 'flex flex-col gap-0.5',
  label: 'text-sm font-medium',
  select: `${control} h-10`,
  textarea: `${control} min-h-24 resize-y py-2`,
  hint: 'text-xs text-dark-40',
  error: 'text-xs text-red-600',
  alert:
    'rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700',
  footer: 'gap-2',
}
