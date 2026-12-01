/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import React from 'react'
import { dropdownTokens as tokens } from './Dropdown.tokens'
import type { DropdownItemType, DropdownProps } from './Dropdown.types'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Typography,
} from '@/shared/components/ui'
import { cn } from '@/shared/utils'

const DropdownItem = ({ item }: { item: DropdownItemType }) => {
  if (item.items?.length) {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger disabled={item.disabled}>
          {item.icon}
          <Typography variant="span" className={item.className}>
            {item.label}
          </Typography>
        </DropdownMenuSubTrigger>
        <DropdownMenuPortal>
          <DropdownMenuSubContent>
            {item.items.map((subItem) => (
              <DropdownItem key={subItem.label} item={subItem} />
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub>
    )
  }

  return (
    <DropdownMenuItem
      className={tokens.item}
      disabled={item.disabled}
      onClick={item.onClick}
    >
      {item.icon}
      <Typography
        variant="span"
        weight="font-medium"
        className={item.className}
      >
        {item.label}
      </Typography>
      {item.shortcut && (
        <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>
      )}
    </DropdownMenuItem>
  )
}

export const Dropdown = ({
  trigger,
  groups,
  align = 'start',
  side = 'bottom',
  className,
}: DropdownProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent align={align} side={side} className={cn(className)}>
        {groups.map((group, index) => (
          <React.Fragment key={group.label ?? index}>
            {index > 0 && <DropdownMenuSeparator />}
            {group.label && (
              <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
            )}
            <DropdownMenuGroup className={tokens.group}>
              {group.items.map((item) => (
                <DropdownItem key={item.label} item={item} />
              ))}
            </DropdownMenuGroup>
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
