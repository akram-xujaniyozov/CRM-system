import { URLS } from '@/shared/constants'
import type { ErrorResponseDto, MutateCallbacks } from '@/shared/lib/api'
import { useUpdatePatch } from '@/shared/lib/api'

import { invalidateTasks } from './invalidateTasks'
import type { AssignTaskRequestDto, TaskResponseDto } from '../types/dto'

export const useAssignTask = () => {
  const { mutate, isPending, error } = useUpdatePatch<
    AssignTaskRequestDto,
    TaskResponseDto,
    ErrorResponseDto
  >()

  const updateTask = (
    id: string,
    data: AssignTaskRequestDto,
    callbacks?: MutateCallbacks<TaskResponseDto, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.tasks.assign(id), item: data },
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
