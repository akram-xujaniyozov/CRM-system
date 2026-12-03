export type ClientResponseDto = {
  id: string
  fullName: string
  companyName: string | null
  phone: string
  email: string | null
  address: string | null
  description: string | null
  ownerId: string
  createdById: string
  deletedAt: string | null
  createdAt: string
  updatedAt: string
}

export type CreateClientRequestDto = {
  fullName: string
  companyName?: string
  phone: string
  email?: string
  address?: string
  description?: string
}

export type CreateClientResponseDto = ClientResponseDto

export type UpdateClientRequestDto = Partial<CreateClientRequestDto>

export type UpdateClientResponseDto = ClientResponseDto

export type DeleteClientResponseDto = {
  message: string
}

export type ClientsQuery = {
  limit: number
  offset: number
  q: string
  sort: string
  order: string
}
