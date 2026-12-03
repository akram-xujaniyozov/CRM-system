import { URLS } from '@/shared/constants'
import { useCreate, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import { invalidateTasks } from './invalidateTasks'
import type { CreateTaskRequestDto, TaskResponseDto } from '../types/dto'

export const useCreateTask = () => {
  const { mutate, isPending, error } = useCreate<
    CreateTaskRequestDto,
    TaskResponseDto,
    ErrorResponseDto
  >(URLS.tasks.create)

  const createTask = (
    data: CreateTaskRequestDto,
    callbacks?: MutateCallbacks<TaskResponseDto, ErrorResponseDto>,
  ) => {
    mutate(data, {
      onSuccess: (res) => {
        invalidateTasks()
        callbacks?.onSuccess?.(res)
      },
      onError: callbacks?.onError,
    })
  }

  return { createTask, isPending, error }
}
