import { URLS } from '@/shared/constants'
import type { ErrorResponseDto, MutateCallbacks } from '@/shared/lib/api'
import { useDelete } from '@/shared/lib/api'

import { invalidateTasks } from './invalidateTasks'

export const useDeleteTask = () => {
  const { mutate, isPending, error } = useDelete<unknown, ErrorResponseDto>()

  const deleteTask = (
    id: string,
    callbacks?: MutateCallbacks<unknown, ErrorResponseDto>,
  ) => {
    mutate(URLS.tasks.delete(id), {
      onSuccess: (res) => {
        invalidateTasks()
        callbacks?.onSuccess?.(res)
      },
      onError: callbacks?.onError,
    })
  }

  return { deleteTask, isPending, error }
}
