import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { Check } from 'lucide-react'

import { cn } from '@/shared/utils'

export type CheckboxProps = CheckboxPrimitive.CheckboxProps

const checkboxTokens = {
  root: [
    'peer size-4 shrink-0 rounded-[4px] border border-neutral-40',
    'bg-white outline-none transition-colors',
    'focus-visible:ring-2 focus-visible:ring-primary/30',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'data-[state=checked]:border-primary',
    'data-[state=checked]:bg-primary data-[state=checked]:text-white',
  ].join(' '),

  indicator: 'flex items-center justify-center text-current',
}

export const Checkbox = ({ className, ...props }: CheckboxProps) => {
  return (
    <CheckboxPrimitive.Root
      className={cn(checkboxTokens.root, className)}
      {...props}
    >
      <CheckboxPrimitive.Indicator className={checkboxTokens.indicator}>
        <Check className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}
