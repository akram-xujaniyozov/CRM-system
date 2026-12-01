/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ErrorResponse } from 'react-router-dom'
import type {
  DepartmentsResponseDto,
  DepartmentsRequestDto,
} from '../types/dto'
import { URLS } from '@/shared/constants/'
import { useCreate } from '@/shared/lib/api'

export const useCreateDepartment = () => {
  const {
    mutate: departmentMutate,
    isPending,
    error,
  } = useCreate<DepartmentsRequestDto, DepartmentsResponseDto, ErrorResponse>(
    URLS.departments.create
  )

  const createDepartment = (data: DepartmentsRequestDto) => {
    return departmentMutate(data, {
      onSuccess: () => {
        
      },
      onError: () => {

      }
    })
  }

  return {
    createDepartment,
    isPending,
    error,
  }
}
