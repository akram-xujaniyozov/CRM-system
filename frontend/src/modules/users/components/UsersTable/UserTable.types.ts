import type { UserResponseDto } from '../../types/dto'

export type UsersTableProps = {
  data: UserResponseDto[]
  isLoading?: boolean
  currentUserId?: string
  onView: (user: UserResponseDto) => void
  onEdit: (user: UserResponseDto) => void
  onToggleActive: (user: UserResponseDto) => void
  onResetPassword: (user: UserResponseDto) => void
}
