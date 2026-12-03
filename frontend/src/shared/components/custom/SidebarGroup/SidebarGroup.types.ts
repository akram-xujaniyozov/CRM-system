import type { SidebarItemsType } from '@/shared/types'

export type SidebarGroupProps = {
  sidebarTitle: string
  items: SidebarItemsType[]
  isCollapse: boolean
  profileFullName: string
  profileRole: string
  headerAction?: React.ReactNode
  onLogout: () => void
  onNavigateProfile: () => void
}

export type SidebarGroupTokens = {
  root: string
  header: string
  logo: string
  logoCollapsed: string
  logoExpanded: string
  content: string
  menu: string
  footer: string
  trigger: string
  triggerCollapsed: string
  triggerExpanded: string
  avatarFallback: string
  userInfo: string
  userName: string
  userRole: string
  menuItemLabel: string
  logoutLabel: string
  logoutIcon: string
  dropdownContent: string
  title: string
  titleCollapsed: string
}
