import type { ClientFormTypes } from '../components/ClientModal'
import type { ClientResponseDto } from '../types/dto'

export const toClientFormValues = (
  client: ClientResponseDto,
): ClientFormTypes => ({
  fullName: client.fullName,
  companyName: client.companyName ?? '',
  phone: client.phone,
  email: client.email ?? '',
  address: client.address ?? '',
  description: client.description ?? '',
})
