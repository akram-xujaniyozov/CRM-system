export const PaginationTokens = {
  wrapper:
    'grid w-full grid-cols-2 items-center gap-x-3 gap-y-3 py-5 sm:grid-cols-[1fr_auto_1fr]',
  nav: {
    base: 'order-1 col-span-2 flex h-7 items-center justify-center gap-2 sm:order-2 sm:col-span-1 sm:gap-4',
    pageBtnWrapper: 'hidden items-center gap-1 sm:flex',
    summary:
      'min-w-16 text-center font-mono text-sm font-medium text-dark-30 sm:hidden',
  },
  arrowButton: {
    base: 'group shadow-none border border-transparent p-[0px] text-dark-30/[.15] rounded-[5px] bg-sidebar-10',
    disabled:
      'cursor-not-allowed bg-transparent text-dark-30/[.15] fill-dark-30/[.15]',
    hover:
      'hover:shadow-none hover:bg-primary-10/[.15] hover:text-primary-10 hover:border-transparent',
    pressed:
      'active:shadow-none active:bg-primary-10/[.15] active:text-primary-10 active:border-transparent',
    focus:
      'focus-visible:shadow-none focus-visible:bg-primary-10/[.15] focus-visible:text-primary-10 focus-visible:border-transparent',
    icon: 'text-dark-30/[.80] group-hover:text-primary-10',
    iconDisabled: 'text-dark-30/[.15]',
  },
  pageButton: {
    base: 'inline-flex h-7 min-w-7 items-center justify-center rounded-[5px] border border-transparent bg-transparent px-1.5 text-[14px] font-normal text-dark-30 shadow-none',
    active: 'cursor-default border-dark-30/[.25] bg-sidebar-10 shadow-none',
    hover:
      'hover:shadow-none hover:bg-sidebar-20/[.15] hover:border-transparent',
    focus:
      'focus-visible:shadow-none focus-visible:bg-sidebar-20/[.15] focus-visible:border-transparent',
    pressed:
      'active:shadow-none active:bg-sidebar-20/[.15] active:border-transparent',
    ellipsis:
      'inline-flex h-7 min-w-7 select-none items-center justify-center text-[14px] text-dark-30/[.50]',
  },
  countWrapper: {
    base: 'order-2 flex items-center gap-1 sm:order-1',
    text: 'text-dark-40/[.50] font-mono text-sm leading-none font-medium',
    current: 'text-dark-30 font-mono text-sm leading-none font-medium',
  },
  limit: 'order-3 flex justify-end',
}
