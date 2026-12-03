import {
  AlertTriangle,
  Activity,
  Building2,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  Users,
} from 'lucide-react'

import type { TaskStatus } from '@/modules/tasks'
import { TASK_STATUSES } from '@/modules/tasks/constants/task.constants'
import { USER_ROLES } from '@/modules/users/constants'
import type { UserRole } from '@/shared/store'

import type { StatCardProps } from '../components/StatCard'
import type {
  DashboardSummaryDto,
  ManagerWorkloadRow,
  RoleCount,
  StatusCount,
} from '../types/dto'

export const toStatusCounts = (rows: StatusCount[] = []) => {
  const counts = Object.fromEntries(
    TASK_STATUSES.map((status) => [status, 0]),
  ) as Record<TaskStatus, number>
  rows.forEach(({ status, count }) => {
    counts[status] = count
  })
  return counts
}

export const toRoleCounts = (rows: RoleCount[] = []) => {
  const counts = Object.fromEntries(
    USER_ROLES.map((role) => [role, 0]),
  ) as Record<UserRole, number>
  rows.forEach(({ role, count }) => {
    counts[role] = count
  })
  return counts
}

export const sumCounts = (rows: { count: number }[] = []) =>
  rows.reduce((sum, row) => sum + row.count, 0)

const overdueTone = (count: number) => (count > 0 ? 'danger' : 'success')

export const buildStatCards = (s: DashboardSummaryDto): StatCardProps[] => {
  switch (s.role) {
    case 'ADMIN': {
      const roles = toRoleCounts(s.users.byRole)
      return [
        {
          label: 'Faol foydalanuvchilar',
          value: s.users.total,
          icon: Users,
          tone: 'info',
          hint: `${roles.ADMIN} admin · ${roles.MANAGER} menejer · ${roles.EMPLOYEE} xodim`,
        },
        { label: 'Mijozlar', value: s.clients.total, icon: Building2 },
        {
          label: 'Topshiriqlar',
          value: sumCounts(s.tasks.byStatus),
          icon: ClipboardList,
          hint: `Oxirgi 30 kunda ${s.completedLast30Days} ta yakunlangan`,
        },
        {
          label: "Muddati o'tgan",
          value: s.overdue,
          icon: AlertTriangle,
          tone: overdueTone(s.overdue),
        },
      ]
    }

    case 'MANAGER': {
      const counts = toStatusCounts(s.tasks.byStatus)
      return [
        {
          label: 'Mening mijozlarim',
          value: s.clients.total,
          icon: Building2,
          tone: 'info',
        },
        {
          label: 'Topshiriqlarim',
          value: sumCounts(s.tasks.byStatus),
          icon: ClipboardList,
        },
        { label: 'Jarayonda', value: counts.IN_PROGRESS, icon: Activity },
        {
          label: "Muddati o'tgan",
          value: s.overdue,
          icon: AlertTriangle,
          tone: overdueTone(s.overdue),
        },
      ]
    }

    case 'EMPLOYEE': {
      const counts = toStatusCounts(s.tasks.byStatus)
      return [
        {
          label: 'Jarayonda',
          value: counts.IN_PROGRESS,
          icon: Activity,
          tone: 'info',
        },
        { label: 'Bugun tugaydi', value: s.dueToday, icon: CalendarClock },
        {
          label: 'Shu hafta tugaydi',
          value: s.dueThisWeek,
          icon: CalendarDays,
        },
        {
          label: "Muddati o'tgan",
          value: s.overdue,
          icon: AlertTriangle,
          tone: overdueTone(s.overdue),
        },
      ]
    }
  }
}

export const dashboardDescription = {
  ADMIN: 'Tizimning umumiy holati',
  MANAGER: 'Sizning mijozlaringiz va topshiriqlaringiz',
  EMPLOYEE: 'Sizga biriktirilgan topshiriqlar',
} as const

export const toWorkloadRows = (rows: ManagerWorkloadRow[] = []) =>
  rows
    .flatMap(({ employee, activeTasks }) =>
      employee
        ? [
            {
              userId: employee.id,
              fullName: `${employee.firstName} ${employee.lastName}${employee.isActive ? '' : ' (faolsiz)'}`,
              openTasks: activeTasks,
            },
          ]
        : [],
    )
    .sort((a, b) => b.openTasks - a.openTasks)
