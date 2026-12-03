import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

import { avatarGroupTokens as tokens } from './AvatarGroup.tokens'
import type { AvatarGroupProps } from './AvatarGroup.types'

export const AvatarGroup = ({
  src,
  fallback,
  alt,
  classNames,
}: AvatarGroupProps) => {
  return (
    <Avatar className={cn(tokens.root, classNames?.root)}>
      {src ? (
        <AvatarImage
          src={src}
          alt={alt}
          width={100}
          height={100}
          className={cn(classNames?.src)}
        />
      ) : (
        <AvatarFallback className={cn(tokens.fallback, classNames?.fallback)}>
          {fallback}
        </AvatarFallback>
      )}
    </Avatar>
  )
}
