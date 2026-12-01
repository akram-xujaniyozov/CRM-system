/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { cn } from '@/shared/utils/index'

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-dark-40/10 dark:bg-neutral-40/10',
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
