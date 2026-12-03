import type { ClientResponseDto } from '../../types/dto'

export type ClientsTableProps = {
  data: ClientResponseDto[]
  isLoading?: boolean
  onView: (client: ClientResponseDto) => void
  onEdit: (client: ClientResponseDto) => void
  onDelete: (client: ClientResponseDto) => void
}
