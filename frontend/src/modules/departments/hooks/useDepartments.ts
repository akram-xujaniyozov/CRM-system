/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { useLocation } from 'react-router-dom'
import type { DepartmentsResponseDto } from '../types/dto'
import { QUERY_KEYS, URLS } from '@/shared/constants'
import { useGet, type ResponseDataWithPagination } from '@/shared/lib/api'

export const useDepartments = () => {
  const { search } = useLocation()

  const { data: departmentsData, isLoading: isLoadingDepartments } = useGet<
    ResponseDataWithPagination<DepartmentsResponseDto>
  >([QUERY_KEYS.DEPARTMENTS, search], URLS.departments.get)

  return {
    departmentsData,
    isLoadingDepartments,
  }
}
