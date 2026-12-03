export const PERMISSIONS = {
  DASHBOARD_VIEW: 'dashboard:view',
  USERS_VIEW: 'users:view',
  CLIENTS_VIEW: 'clients:view',
  TASKS_VIEW: 'tasks:view',
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  ADMIN: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.USERS_VIEW,
    PERMISSIONS.CLIENTS_VIEW,
    PERMISSIONS.TASKS_VIEW,
  ],

  MANAGER: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.CLIENTS_VIEW,
    PERMISSIONS.TASKS_VIEW,
  ],

  EMPLOYEE: [PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.TASKS_VIEW],
};

export const getPermissionsByRole = (role: UserRole): Permission[] =>
  ROLE_PERMISSIONS[role];
