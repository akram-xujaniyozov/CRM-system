/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { Eye, EyeOff } from 'lucide-react'
import { forwardRef, useState } from 'react'
import { passwordInputTokens as tokens } from './PasswordInput.tokens'
import type { PasswordInputProps } from './PasswordInput.types'
import { Input, Label, Typography } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    { label, status = 'default', message, id, className, disabled, ...props },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false)

    return (
      <div className={tokens.root}>
        {label && <Label htmlFor={id}>{label}</Label>}
        <div className={tokens.inputWrapper}>
          <Input
            {...props}
            ref={ref}
            id={id}
            disabled={disabled}
            type={isVisible ? 'text' : 'password'}
            status={status}
            className={cn(tokens.input, className)}
          />
          <button
            type="button"
            disabled={disabled}
            className={tokens.toggle}
            onClick={() => setIsVisible((prev) => !prev)}
            aria-label={isVisible ? 'Parolni yashirish' : "Parolni ko'rsatish"}
          >
            {isVisible ? (
              <Eye className={tokens.icon} />
            ) : (
              <EyeOff className={tokens.icon} />
            )}
          </button>
        </div>
        {message && (
          <Typography className={tokens.message}>{message}</Typography>
        )}
      </div>
    )
  }
)
PasswordInput.displayName = 'PasswordInput'
