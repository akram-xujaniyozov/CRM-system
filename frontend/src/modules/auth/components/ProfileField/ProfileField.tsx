import { Typography } from '@/shared/components/ui'

import { profileFieldTokens as tokens } from './ProfileField.tokens'
import type { ProfileFieldProps } from './ProfileField.types'

export const ProfileField = ({ label, value }: ProfileFieldProps) => (
  <div className={tokens.field}>
    <Typography className={tokens.fieldLabel}>{label}</Typography>
    <Typography variant="span" className={tokens.fieldValue}>
      {value ?? '-'}
    </Typography>
  </div>
)
