import { LayoutDashboard, Users, Contact, ClipboardList } from 'lucide-react'

import type { SidebarItemsType } from '@/shared/types'

import { ROUTES } from './routes'

export const sidebarList: SidebarItemsType[] = [
  {
    title: 'Dashboard',
    path: ROUTES.DASHBOARD,
    icon: <LayoutDashboard className="size-[18px]" />,
    permission: 'dashboard:view',
  },
  {
    title: 'Mijozlar',
    path: ROUTES.CLIENTS,
    icon: <Contact className="size-[18px]" />,
    permission: 'clients:view',
  },
  {
    title: 'Vazifalar',
    path: ROUTES.TASKS,
    icon: <ClipboardList className="size-[18px]" />,
    permission: 'tasks:view',
  },
  {
    title: 'Foydalanuvchilar',
    path: ROUTES.USERS,
    icon: <Users className="size-[18px]" />,
    permission: 'users:view',
  },
]
