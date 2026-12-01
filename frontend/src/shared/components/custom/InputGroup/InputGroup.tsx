/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { forwardRef } from 'react'
import { inputGroupTokens as tokens } from './InputGroup.tokens'
import type { InputGroupProps } from './InputGroup.types'
import { Input, Label, Typography } from '@/shared/components/ui'

export const InputGroup = forwardRef<HTMLInputElement, InputGroupProps>(
  ({ label, status = 'default', message, id, ...props }, ref) => {
    return (
      <div className={tokens.root}>
        {label && <Label htmlFor={id}>{label}</Label>}
        <Input {...props} ref={ref} id={id} status={status} />
        {message && (
          <Typography className={tokens.message}>{message}</Typography>
        )}
      </div>
    )
  }
)
InputGroup.displayName = 'InputGroup'
