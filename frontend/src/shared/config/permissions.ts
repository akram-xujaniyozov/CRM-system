export const PERMISSIONS = {
  DASHBOARD_VIEW: 'dashboard:view',
  USERS_VIEW: 'users:view',
  CLIENTS_VIEW: 'clients:view',
  TASKS_VIEW: 'tasks:view',
} as const

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS]
