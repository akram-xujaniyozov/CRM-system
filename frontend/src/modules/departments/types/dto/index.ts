/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

export type DepartmentsResponseDto = {
  id: string
  name: string | null
  createdAt: string | null
  updatedAt: string | null
  deletedAt: string | null
  createdBy: string | null
  updatedBy: string | null
  deletedBy: string | null
  _count: { positions: number; users: number }
}

export type DepartmentsRequestDto = {
  name: string
}
