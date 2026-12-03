import type { Permission } from '@/shared/config/permissions'

export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE'

export type AuthUser = {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
  mustChangePassword: boolean
  permissions: Permission[]
}

export type AuthState = {
  token: string | null
  user: AuthUser | null
  isAuthenticated: boolean

  setAuth: (accessToken: string, user: AuthUser) => void
  setToken: (accessToken: string) => void
  setUser: (user: AuthUser) => void
  clearAuth: () => void
}
