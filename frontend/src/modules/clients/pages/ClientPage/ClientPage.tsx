import { useNavigate, useParams } from 'react-router-dom'

import { Typography } from '@/shared/components/ui'
import {
  DetailField,
  DetailLayout,
  DetailSection,
} from '@/shared/layouts/page-detail'
import { formatDate } from '@/shared/utils/date'

import { useGetClient } from '../../hooks/useGetClient'

export const ClientPage = () => {
  const { clientId = '' } = useParams<{ clientId: string }>()
  const navigate = useNavigate()

  const { client, isPending, error } = useGetClient(clientId)

  if (isPending) {
    return <Typography>Yuklanmoqda...</Typography>
  }

  if (error || !client) {
    return (
      <div className="p-6">
        <Typography>
          {error?.message || "Mijoz ma'lumotlari topilmadi"}
        </Typography>
      </div>
    )
  }

  return (
    <DetailLayout
      title={client.fullName}
      subtitle={client.companyName || undefined}
      onBack={() => navigate(-1)}
      info={
        <>
          <DetailField label="Telefon raqami" value={client.phone} />
          <DetailField label="Email" value={client.email} />
          <DetailField label="Manzil" value={client.address} />
          <DetailField
            label="Yaratilgan sana"
            value={formatDate(client.createdAt)}
          />
        </>
      }
    >
      <DetailSection title="Mijoz haqida">
        <Typography>{client.description || 'Tavsif mavjud emas'}</Typography>
      </DetailSection>
    </DetailLayout>
  )
}
