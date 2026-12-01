/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ReactNode } from 'react'
import { cn } from '@/shared/utils/twMerge'
import { type TypographyTokens, typographyTokens } from '@/tokens'

export type TypographyVariant = keyof TypographyTokens['textStyles']['inline']

export type TypographyProps = {
  variant?: TypographyVariant
  weight?: `font-${Extract<keyof TypographyTokens['fontWeight'], string>}`
  className?: string
  children: ReactNode | string | null
  onClick?: () => void
}

const typographyClasses = (variant: TypographyVariant, weight: string) => {
  const { fontSize } = typographyTokens.textStyles.inline[variant]
  return `text-${fontSize} ${weight}`
}

export const Typography = ({
  children,
  className = '',
  variant = 'p',
  weight = 'font-regular',
  ...props
}: TypographyProps) => {
  const Component = variant

  return (
    <Component
      {...props}
      className={cn(typographyClasses(variant, weight), className)}
    >
      {children}
    </Component>
  )
}
