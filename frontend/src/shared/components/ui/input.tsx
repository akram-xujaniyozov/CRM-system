/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import * as React from 'react'
import { cn } from '@/shared/utils/index'

const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<'input'> & { status: 'default' | 'error' | 'success' }
>(({ className, type, status, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-9 w-full rounded-md border border-dark-20/60 bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-dark-40 placeholder:text-dark-10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-10 focus-visible:bg-neutral-30/75 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:border-dark-30 dark:file:text-neutral-10 dark:placeholder:text-dark-10 dark:focus-visible:ring-dark-10',
        status === 'error' &&
          'border-red-40 focus-visible:ring-red-40 dark:border-red-30 dark:focus-visible:ring-red-30',
        status === 'success' &&
          'border-green-40 focus-visible:ring-green-40 dark:border-green-30 dark:focus-visible:ring-green-30',
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = 'Input'

export { Input }
