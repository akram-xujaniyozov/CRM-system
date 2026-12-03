import type { Permission } from '@/shared/config/permissions'
import type { TokenResponseDto, UserRole } from '@/shared/lib/api'

export type LoginRequestDto = {
  email: string
  password: string
}

export type AuthUserDto = {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
  mustChangePassword: boolean
  permissions: Permission[]
}

export type LoginResponseDto = TokenResponseDto & {
  user: AuthUserDto
}
export type LogoutResponse = null

export type MeResponseDto = AuthUserDto & {
  isActive: boolean
  tokenVersion: number
}

export type ChangePasswordRequestDto = {
  currentPassword: string
  newPassword: string
}

export type ChangePasswordResponseDto = {
  message: string
}
