/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import React from 'react'
import { PasswordModal, ProfileCard } from '../components'
import { useProfile, usePasswordProfile } from '../hooks'

export const ProfilePage = () => {
  const { profileData } = useProfile()
  const { changePasswordProfile } = usePasswordProfile()

  const [openModal, setOpenModal] = React.useState(false)

  return (
    <React.Fragment>
      <ProfileCard
        fullName={profileData?.data?.fullName}
        role={profileData?.data?.role}
        department={profileData?.data?.department}
        position={profileData?.data?.position}
        phone={profileData?.data?.phone}
        onChangePassword={() => setOpenModal(true)}
      />
      <PasswordModal
        open={openModal}
        onOpenChange={setOpenModal}
        onSubmit={(data) => changePasswordProfile(data)}
      />
    </React.Fragment>
  )
}
