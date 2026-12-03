import type { SidebarGroupTokens } from './SidebarGroup.types'

export const sidebarGroupTokens: SidebarGroupTokens = {
  root: 'overflow-hidden',
  header:
    'bg-neutral-10 flex h-[calc(4rem-1px)] shrink-0 flex-row items-center gap-2 px-3 py-0',
  title: 'min-w-0 flex-1 truncate',
  titleCollapsed: 'text-center',
  logo: 'object-contain transition-all duration-300',
  logoCollapsed: 'w-full h-10',
  logoExpanded: 'w-full h-16',
  content: 'px-2 bg-neutral-10',
  menu: 'gap-1',
  footer: 'h-20 bg-neutral-10',
  trigger: 'p-3 h-full flex items-center gap-2 transition-all duration-300',
  triggerCollapsed: 'justify-center',
  triggerExpanded: 'justify-start',
  avatarFallback: 'bg-green-40 text-lg font-regular',
  userInfo: 'flex flex-col items-start overflow-hidden whitespace-nowrap',
  userName: 'text-base',
  userRole: 'text-sm',
  menuItemLabel: 'text-sm',
  logoutLabel: 'text-sm text-red-40',
  logoutIcon: 'text-red-40',
  dropdownContent: 'w-60 py-3 px-4 shadow-lg',
}
