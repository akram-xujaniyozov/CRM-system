// modules/users/pages/UsersPage/UsersPage.tsx
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useEffect, useState } from 'react'
import { generatePath, useNavigate } from 'react-router-dom'

import { useMe } from '@/modules/auth/hooks'
import { FilterDropdown, Pagination } from '@/shared/components/custom'
import { Typography } from '@/shared/components/ui'
import { ROUTES } from '@/shared/constants'
import { useDebounce } from '@/shared/hooks'
import { PagesLayout } from '@/shared/layouts'
import type { LimitOptionsType } from '@/shared/types'

import { UsersTable, useUserActions } from '../../components'
import { USER_ROLE_FILTERS, USER_STATUS_FILTERS } from '../../constants'
import { useGetUsers } from '../../hooks'
import type { UserResponseDto } from '../../types/dto'

export const UsersPage = () => {
  const navigate = useNavigate()
  const { user: me } = useMe()
  const actions = useUserActions()

  const [query, setQuery] = useQueryStates({
    q: parseAsString.withDefault(''),
    role: parseAsString.withDefault(''),
    is_active: parseAsString.withDefault(''),
    limit: parseAsInteger.withDefault(20),
    offset: parseAsInteger.withDefault(0),
  })
  const { users, isPending, error } = useGetUsers(query)

  const [qInput, setQInput] = useState(query.q)
  const debouncedQ = useDebounce(qInput, 400)
  useEffect(() => {
    if (debouncedQ !== query.q) setQuery({ q: debouncedQ, offset: 0 })
  }, [debouncedQ, query.q, setQuery])

  const openDetail = (user: UserResponseDto) =>
    navigate(generatePath(ROUTES.USER_PROFILE, { userId: user.id }))

  return (
    <PagesLayout
      title="Foydalanuvchilar"
      description="Tizim foydalanuvchilari, ularning rollari va holatini boshqarish"
      actionLabel="Yangi foydalanuvchi"
      onAction={actions.openCreate}
      search={{
        value: qInput,
        onChange: setQInput,
        placeholder: "Ism yoki email bo'yicha qidirish...",
      }}
      filters={
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown
            options={USER_ROLE_FILTERS}
            value={query.role}
            onChange={(role) => setQuery({ role, offset: 0 })}
          />
          <FilterDropdown
            options={USER_STATUS_FILTERS}
            value={query.is_active}
            onChange={(is_active) => setQuery({ is_active, offset: 0 })}
          />
        </div>
      }
      pagination={
        users && (
          <Pagination
            currentPageIndex={Math.floor(query.offset / query.limit) + 1}
            totalPages={users.totalPages}
            totalItems={users.total}
            limit={String(query.limit) as LimitOptionsType}
            onPageChange={(page) =>
              setQuery({ offset: (page - 1) * query.limit })
            }
            onLimitChange={(value) =>
              setQuery({ limit: Number(value), offset: 0 })
            }
          />
        )
      }
      dialog={actions.dialogs}
    >
      {error ? (
        <Typography className="text-destructive">
          Foydalanuvchilarni yuklashda xatolik yuz berdi.
        </Typography>
      ) : (
        <UsersTable
          data={users?.items ?? []}
          isLoading={isPending}
          currentUserId={me?.id}
          onView={openDetail}
          onEdit={actions.openEdit}
          onToggleActive={actions.askToggle}
          onResetPassword={actions.askReset}
        />
      )}
    </PagesLayout>
  )
}
