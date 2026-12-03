import { Pencil } from 'lucide-react'

import { AvatarGroup } from '@/shared/components/custom'
import { Button, Headline, Typography } from '@/shared/components/ui'
import { getInitials } from '@/shared/utils/getInitials'

import { profileCardTokens as tokens } from './ProfileCard.tokens'
import type { ProfileCardProps } from './ProfileCard.types'
import { ProfileField } from '../ProfileField'

export const ProfileCard = ({
  fullName,
  role,
  email,
  isActive,
  onChangePassword,
}: ProfileCardProps) => {
  return (
    <div className={tokens.root}>
      <div className={tokens.header}>
        <AvatarGroup
          fallback={getInitials(fullName)}
          classNames={{
            root: 'size-16',
            fallback: 'bg-green-40 w-full text-2xl',
          }}
        />
        <div className={tokens.headerInfo}>
          <Headline variant="h3" className={tokens.name}>
            {fullName}
          </Headline>
          <Typography className={tokens.role}>{role ?? '-'}</Typography>
        </div>
      </div>
      <div className={tokens.fields}>
        <ProfileField label="Role" value={role ?? '-'} />
        <ProfileField label="Elektron pochta" value={email ?? '-'} />
        <ProfileField label="Status" value={isActive ? 'Faol' : 'Faol emas'} />
      </div>
      <Button
        variant="success"
        className={tokens.button}
        onClick={onChangePassword}
      >
        <Pencil />
        Parolni o'zgartirish
      </Button>
    </div>
  )
}
