import type { UserFormTypes } from '../schemas/user.schema'
import type {
  CreateUserRequestDto,
  UpdateUserRequestDto,
  UserResponseDto,
} from '../types/dto'

export const toUserFormValues = (
  user: UserResponseDto,
): Partial<UserFormTypes> => ({
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  phone: user.phone ?? '',
  role: user.role,
})

export const toCreateUserDto = (d: UserFormTypes): CreateUserRequestDto => ({
  firstName: d.firstName,
  lastName: d.lastName,
  email: d.email,
  phone: d.phone || undefined,
  role: d.role,
  password: d.password,
})

export const toUpdateUserDto = (
  d: UserFormTypes,
  omitRole = false,
): UpdateUserRequestDto => ({
  firstName: d.firstName,
  lastName: d.lastName,
  phone: d.phone || undefined,
  ...(omitRole ? {} : { role: d.role }),
})
