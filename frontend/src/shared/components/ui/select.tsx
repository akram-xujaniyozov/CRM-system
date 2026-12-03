import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import * as React from 'react'

import { cn } from '@/shared/utils'

export const Select = SelectPrimitive.Root

export const SelectGroup = SelectPrimitive.Group

export const SelectValue = SelectPrimitive.Value

export const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      'flex h-9 min-h-9 w-full items-center justify-between',
      'rounded-md border border-dark-20/60 bg-white px-4',
      'text-sm text-gray-700 outline-none',
      'placeholder:text-gray-400',
      'transition-colors',
      'hover:border-gray-300',
      'focus:border-gray-400 focus:ring-2 focus:ring-gray-200',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'data-[placeholder]:text-gray-400',
      className,
    )}
    {...props}
  >
    {children}

    <SelectPrimitive.Icon asChild>
      <ChevronDown className="size-4 shrink-0 text-gray-500" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))

SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

export const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      position={position}
      sideOffset={4}
      className={[
        'relative z-50 min-w-[var(--radix-select-trigger-width)]',
        'max-h-[var(--radix-select-content-available-height)]',
        'overflow-hidden rounded-xl border border-gray-200',
        'bg-white shadow-lg',
        'data-[state=open]:animate-in data-[state=closed]:animate-out',
        'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      <SelectScrollUpButton />

      <SelectPrimitive.Viewport className="p-1">
        {children}
      </SelectPrimitive.Viewport>

      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))

SelectContent.displayName = SelectPrimitive.Content.displayName

export const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex min-h-11 w-full cursor-default select-none items-center',
      'rounded-lg py-2 pl-3 pr-9 text-sm text-gray-700 outline-none',
      'focus:bg-gray-100 focus:text-gray-900',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-40',
      'data-[highlighted]:bg-gray-100',
      className,
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>

    <span className="absolute right-3 flex size-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </span>
  </SelectPrimitive.Item>
))

SelectItem.displayName = SelectPrimitive.Item.displayName

export const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={['px-3 py-2 text-xs font-medium text-gray-400', className]
      .filter(Boolean)
      .join(' ')}
    {...props}
  />
))

SelectLabel.displayName = SelectPrimitive.Label.displayName

export const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={['my-1 h-px bg-gray-100', className].filter(Boolean).join(' ')}
    {...props}
  />
))

SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export const SelectScrollUpButton = () => (
  <SelectPrimitive.ScrollUpButton className="flex items-center justify-center py-1">
    <ChevronUp className="size-4 text-gray-500" />
  </SelectPrimitive.ScrollUpButton>
)

export const SelectScrollDownButton = () => (
  <SelectPrimitive.ScrollDownButton className="flex items-center justify-center py-1">
    <ChevronDown className="size-4 text-gray-500" />
  </SelectPrimitive.ScrollDownButton>
)
