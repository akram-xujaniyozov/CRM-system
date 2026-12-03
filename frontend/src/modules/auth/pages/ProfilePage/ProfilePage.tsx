import React from 'react'

import { useMe, useChangePassword } from '@/modules/auth/hooks'
import { PasswordModal } from '@/shared/components/custom'

import { ProfileCard } from '../../components/ProfileCard'

export const ProfilePage = () => {
  const { user } = useMe()
  const { changePasswordMe } = useChangePassword()

  const [openModal, setOpenModal] = React.useState(false)

  return (
    <React.Fragment>
      <ProfileCard
        fullName={user?.firstName + ' ' + user?.lastName}
        role={user?.role}
        email={user?.email}
        isActive={user?.isActive}
        onChangePassword={() => setOpenModal(true)}
      />
      <PasswordModal
        open={openModal}
        onOpenChange={setOpenModal}
        onSubmit={(data) => changePasswordMe(data)}
      />
    </React.Fragment>
  )
}
