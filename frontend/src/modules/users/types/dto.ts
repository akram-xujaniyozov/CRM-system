export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE'

export type UserResponseDto = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  role: UserRole
  isActive: boolean
  mustChangePassword: boolean
  createdAt: string
  updatedAt: string
}

export type CreateUserRequestDto = {
  firstName: string
  lastName: string
  email: string
  phone?: string
  role: UserRole
  password: string
}

export type UpdateUserRequestDto = Partial<
  Pick<CreateUserRequestDto, 'firstName' | 'lastName' | 'phone' | 'role'>
>

export type ResetUserPasswordRequestDto = { password: string }

export type AssignableUserDto = Pick<
  UserResponseDto,
  'id' | 'firstName' | 'lastName'
>
