import { URLS } from '@/shared/constants'
import type { ErrorResponseDto, MutateCallbacks } from '@/shared/lib/api'
import { useUpdatePatch } from '@/shared/lib/api'

import { invalidateTasks } from './invalidateTasks'
import type { TaskResponseDto, UpdateTaskRequestDto } from '../types/dto'

export const useUpdateTask = () => {
  const { mutate, isPending, error } = useUpdatePatch<
    UpdateTaskRequestDto,
    TaskResponseDto,
    ErrorResponseDto
  >()

  const updateTask = (
    id: string,
    data: UpdateTaskRequestDto,
    callbacks?: MutateCallbacks<TaskResponseDto, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.tasks.update(id), item: data },
      {
        onSuccess: (res) => {
          invalidateTasks()
          callbacks?.onSuccess?.(res)
        },
        onError: callbacks?.onError,
      },
    )
  }

  return { updateTask, isPending, error }
}
