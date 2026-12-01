/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

export type ProfileResponseDto = {
  data: {
    id: string
    fullName: string | null
    role: string | null
    phone: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    department: null
    position: null
    orders: string[]
  }
  status: number
  date: string
}

export type ChangePasswordRequestDto = {
  oldPassword: string
  newPassword: string
}

export type ChangePasswordResponseDto = {
  data: null
  status: number
  date: string
}
