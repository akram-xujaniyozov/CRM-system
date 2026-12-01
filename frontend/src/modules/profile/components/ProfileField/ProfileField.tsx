/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { profileFieldTokens as tokens } from './ProfileField.tokens'
import type { ProfileFieldProps } from './ProfileField.types'
import { Typography } from '@/shared/components/ui'

export const ProfileField = ({ label, value }: ProfileFieldProps) => (
  <div className={tokens.field}>
    <Typography className={tokens.fieldLabel}>{label}</Typography>
    <Typography variant="span" className={tokens.fieldValue}>
      {value ?? '-'}
    </Typography>
  </div>
)
