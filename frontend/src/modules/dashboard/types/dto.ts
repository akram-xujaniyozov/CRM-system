import type { TaskPriority, TaskStatus } from '@/modules/tasks/types/dto'
import type { UserRole } from '@/modules/users/types/dto'

export type DashboardTasksType = 'recent' | 'overdue'

// Backend groupBy natijasini shu shaklda qaytaradi; nol bo'lgan holatlar tashlab yuboriladi
export type StatusCount = { status: TaskStatus; count: number }
export type RoleCount = { role: UserRole; count: number }
export type PriorityCount = { priority: TaskPriority; count: number }

export type AdminSummaryDto = {
  role: 'ADMIN'
  users: { total: number; byRole: RoleCount[] }
  clients: { total: number }
  tasks: { byStatus: StatusCount[] }
  overdue: number
  completedLast30Days: number
}

export type ManagerWorkloadRow = {
  employee?: {
    id: string
    firstName: string
    lastName: string
    isActive: boolean
  }
  activeTasks: number
}

export type ManagerSummaryDto = {
  role: 'MANAGER'
  clients: { total: number }
  tasks: { byStatus: StatusCount[]; byPriority: PriorityCount[] }
  overdue: number
  employeeWorkload: ManagerWorkloadRow[]
}

export type EmployeeSummaryDto = {
  role: 'EMPLOYEE'
  tasks: { byStatus: StatusCount[] }
  overdue: number
  dueToday: number
  dueThisWeek: number
}

export type DashboardSummaryDto =
  AdminSummaryDto | ManagerSummaryDto | EmployeeSummaryDto
