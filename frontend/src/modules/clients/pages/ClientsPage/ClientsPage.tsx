import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useCallback, useMemo, useState } from 'react'
import { generatePath, useNavigate } from 'react-router-dom'

import { Dropdown, Pagination } from '@/shared/components/custom'
import { Typography, Button } from '@/shared/components/ui'
import { ROUTES } from '@/shared/constants'
import { PagesLayout } from '@/shared/layouts/pages'
import type { LimitOptionsType } from '@/shared/types'

import { ClientModal, ClientsTable, ClientDeleteModal } from '../../components'
import type { ClientFormTypes } from '../../components/ClientModal'
import { SORT_FIELDS, SORT_DIRECTIONS } from '../../constants'
import {
  useCreateClient,
  useDeleteClient,
  useGetClients,
  useUpdateClient,
} from '../../hooks'
import type { ClientResponseDto } from '../../types/dto'
import { toClientFormValues } from '../../utils/client.mapper'

export const ClientsPage = () => {
  const navigate = useNavigate()

  const [query, setQuery] = useQueryStates({
    limit: parseAsInteger.withDefault(20),
    offset: parseAsInteger.withDefault(0),
    q: parseAsString.withDefault(''),
    sort: parseAsString.withDefault('createdAt'),
    order: parseAsString.withDefault('desc'),
  })

  const { clients, isPending, error } = useGetClients(query)
  const { createClient } = useCreateClient()
  const { updateClient } = useUpdateClient()
  const { deleteClient, isPending: isDeleting } = useDeleteClient()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingClient, setEditingClient] = useState<ClientResponseDto | null>(
    null,
  )
  const [deletingClient, setDeletingClient] =
    useState<ClientResponseDto | null>(null)

  const initialValues = useMemo(
    () => (editingClient ? toClientFormValues(editingClient) : undefined),
    [editingClient],
  )

  const sortFieldItems = SORT_FIELDS.map((field) => ({
    label: field.label,
    onClick: () => {
      setQuery({ sort: field.value, offset: 0 })
    },
  }))

  const sortDirectionItems = SORT_DIRECTIONS.map((direction) => ({
    label: direction.label,
    onClick: () => {
      setQuery({ order: direction.value, offset: 0 })
    },
  }))

  const openCreate = () => {
    setEditingClient(null)
    setIsModalOpen(true)
  }

  const openEdit = useCallback((client: ClientResponseDto) => {
    setEditingClient(client)
    setIsModalOpen(true)
  }, [])

  const openDetail = useCallback(
    (client: ClientResponseDto) =>
      navigate(generatePath(ROUTES.CLIENT_PROFILE, { clientId: client.id })),
    [navigate],
  )

  const handleSubmit = (data: ClientFormTypes) => {
    if (editingClient) {
      updateClient(editingClient.id, data)
    } else {
      createClient(data)
    }
    setIsModalOpen(false)
  }

  const handleConfirmDelete = () => {
    if (!deletingClient) return
    deleteClient(deletingClient.id)
    setDeletingClient(null)
  }

  const handleLimitChange = (value: string) => {
    setQuery({ limit: Number(value), offset: 0 })
  }

  return (
    <PagesLayout
      title="Mijozlar"
      description="Barcha mijozlarni boshqarish va kuzatish"
      actionLabel="Yangi mijoz"
      onAction={openCreate}
      search={{
        value: query.q,
        onChange: (value) => {
          setQuery({ q: value, offset: 0 })
        },
        placeholder: 'Mijozlarni qidirish...',
      }}
      filters={
        <div className="flex items-center gap-2">
          <Dropdown
            trigger={
              <Button variant="outline">
                {SORT_FIELDS.find((field) => field.value === query.sort)?.label}
              </Button>
            }
            groups={[
              {
                items: sortFieldItems,
              },
            ]}
          />
          <Dropdown
            trigger={
              <Button variant="outline">
                {
                  SORT_DIRECTIONS.find(
                    (direction) => direction.value === query.order,
                  )?.label
                }
              </Button>
            }
            groups={[
              {
                items: sortDirectionItems,
              },
            ]}
          />
        </div>
      }
      pagination={
        clients && (
          <Pagination
            currentPageIndex={Math.floor(query.offset / query.limit) + 1}
            totalPages={clients.totalPages}
            totalItems={clients.total}
            limit={String(query.limit) as LimitOptionsType}
            onPageChange={(page) =>
              setQuery({ ...query, offset: (page - 1) * query.limit })
            }
            onLimitChange={handleLimitChange}
          />
        )
      }
      dialog={
        <>
          <ClientModal
            open={isModalOpen}
            onOpenChange={setIsModalOpen}
            mode={editingClient ? 'edit' : 'create'}
            initialValues={initialValues}
            onSubmit={handleSubmit}
          />
          <ClientDeleteModal
            open={!!deletingClient}
            onOpenChange={(open) => !open && setDeletingClient(null)}
            clientName={deletingClient?.fullName}
            isPending={isDeleting}
            onConfirm={handleConfirmDelete}
          />
        </>
      }
    >
      {error ? (
        <Typography className="text-destructive">
          Mijozlarni yuklashda xatolik yuz berdi.
        </Typography>
      ) : (
        <ClientsTable
          data={clients?.items ?? []}
          isLoading={isPending}
          onView={openDetail}
          onEdit={openEdit}
          onDelete={setDeletingClient}
        />
      )}
    </PagesLayout>
  )
}
