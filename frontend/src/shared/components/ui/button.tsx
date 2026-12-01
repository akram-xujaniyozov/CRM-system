/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/shared/utils/index'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-dark-10 disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 dark:focus-visible:ring-neutral-10',
  {
    variants: {
      variant: {
        default:
          'bg-dark-40 text-neutral-10 shadow hover:bg-dark-30 dark:bg-neutral-10 dark:text-dark-40 dark:hover:bg-neutral-20',
        info: 'bg-accent-30 text-neutral-10 shadow-sm hover:bg-accent-50 dark:bg-accent-30 dark:text-dark-40 dark:hover:bg-accent-30',
        success:
          'bg-green-40 text-neutral-10 shadow-sm hover:bg-green-50 dark:bg-green-30 dark:text-dark-40 dark:hover:bg-green-40',
        destructive:
          'bg-red-40 text-neutral-10 shadow-sm hover:bg-red-50 dark:bg-red-30 dark:hover:bg-red-40',
        outline:
          'border border-neutral-40 bg-neutral-10 shadow-sm hover:bg-neutral-30 hover:text-dark-40 dark:border-dark-30 dark:bg-dark-40 dark:hover:bg-dark-30 dark:hover:text-neutral-10',
        secondary:
          'bg-neutral-30 text-dark-40 shadow-sm hover:bg-neutral-40 dark:bg-dark-30 dark:text-neutral-10 dark:hover:bg-dark-20',
        ghost:
          'hover:bg-neutral-30 hover:text-dark-40 dark:hover:bg-dark-30 dark:hover:text-neutral-10',
        link: 'text-dark-40 underline-offset-4 hover:underline dark:text-neutral-10',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-10 rounded-md px-8',
        icon: 'size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export type ButtonProps = {
  asChild?: boolean
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
