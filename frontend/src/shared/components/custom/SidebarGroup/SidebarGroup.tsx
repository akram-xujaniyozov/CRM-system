import { User, LogOut } from 'lucide-react'

import {
  Sidebar as RootSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup as SidebarGroupComponent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  Separator,
  Button,
  Typography,
  Headline,
} from '@/shared/components/ui'
import { cn, getInitials } from '@/shared/utils'

import { sidebarGroupTokens as tokens } from './SidebarGroup.tokens'
import type { SidebarGroupProps } from './SidebarGroup.types'
import { NavButton } from '../../ui/navbutton'
import { AvatarGroup } from '../AvatarGroup'
import { Dropdown } from '../Dropdown'

export const SidebarGroup = ({
  sidebarTitle,
  items,
  isCollapse,
  profileFullName,
  profileRole,
  onLogout,
  onNavigateProfile,
  headerAction,
}: SidebarGroupProps) => {
  return (
    <RootSidebar className={tokens.root}>
      <SidebarHeader className={tokens.header}>
        <Headline
          variant="h5"
          className={cn(tokens.title, isCollapse && tokens.titleCollapsed)}
        >
          {sidebarTitle}
        </Headline>
        {!isCollapse && headerAction}
      </SidebarHeader>
      <Separator />

      <SidebarContent className={tokens.content}>
        <SidebarGroupComponent>
          <SidebarMenu className={tokens.menu}>
            {items.map((item) => (
              <SidebarMenuItem key={item.path}>
                <NavButton {...item} isCollapse={isCollapse} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupComponent>
      </SidebarContent>
      <Separator />
      <SidebarFooter className={tokens.footer}>
        <Dropdown
          trigger={
            <Button
              variant="outline"
              className={cn(
                tokens.trigger,
                isCollapse ? tokens.triggerCollapsed : tokens.triggerExpanded,
              )}
            >
              <AvatarGroup
                fallback={getInitials(profileFullName)}
                classNames={{
                  fallback: tokens.avatarFallback,
                }}
              />
              {!isCollapse && (
                <div className={tokens.userInfo}>
                  <Typography
                    variant="p"
                    weight="font-medium"
                    className={tokens.userName}
                  >
                    {profileFullName}
                  </Typography>
                  <Typography
                    variant="span"
                    weight="font-light"
                    className={tokens.userRole}
                  >
                    {profileRole}
                  </Typography>
                </div>
              )}
            </Button>
          }
          groups={[
            {
              items: [
                {
                  label: 'Mening Profilim',
                  icon: <User />,
                  className: tokens.menuItemLabel,
                  onClick: onNavigateProfile,
                },
                {
                  label: 'Tizimdan chiqish',
                  icon: <LogOut className={tokens.logoutIcon} />,
                  className: tokens.logoutLabel,
                  onClick: onLogout,
                },
              ],
            },
          ]}
          className={tokens.dropdownContent}
        />
      </SidebarFooter>
    </RootSidebar>
  )
}
