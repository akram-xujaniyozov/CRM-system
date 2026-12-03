import { client as queryClient } from '@/app/providers/QueryProvider'
import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useUpdatePatch, type ErrorResponseDto } from '@/shared/lib/api'
import type {
  MutateCallbacks,
  ResponseDataWithPagination,
} from '@/shared/lib/api/types'

import { invalidateTasks } from './invalidateTasks'
import type {
  TaskResponseDto,
  TaskStatus,
  UpdateTaskStatusRequestDto,
} from '../types/dto'

type Paginated = ResponseDataWithPagination<TaskResponseDto>

const isBoardKey = (key: readonly unknown[]) =>
  typeof key[1] === 'object' && key[1] !== null

const moveTaskInBoardCache = (task: TaskResponseDto, to: TaskStatus) => {
  const closed = to === 'COMPLETED' || to === 'CANCELLED'

  queryClient
    .getQueriesData<Paginated>({ queryKey: QUERY_KEYS.TASKS.ROOT })
    .forEach(([key, data]) => {
      if (!data || !isBoardKey(key)) return
      const { status } = key[1] as { status?: string }

      if (status === task.status) {
        queryClient.setQueryData<Paginated>(key, {
          ...data,
          items: data.items.filter((item) => item.id !== task.id),
          total: Math.max(data.total - 1, 0),
        })
      } else if (status === to) {
        queryClient.setQueryData<Paginated>(key, {
          ...data,
          items: [
            { ...task, status: to, isOverdue: closed ? false : task.isOverdue },
            ...data.items,
          ],
          total: data.total + 1,
        })
      }
    })
}

export const useUpdateTaskStatus = () => {
  const { mutate, isPending, error } = useUpdatePatch<
    UpdateTaskStatusRequestDto,
    TaskResponseDto,
    ErrorResponseDto
  >()

  const updateTaskStatus = async (
    task: TaskResponseDto,
    status: TaskStatus,
    callbacks?: MutateCallbacks<TaskResponseDto, ErrorResponseDto>,
  ) => {
    await queryClient.cancelQueries({ queryKey: QUERY_KEYS.TASKS.ROOT })
    const snapshot = queryClient.getQueriesData<Paginated>({
      queryKey: QUERY_KEYS.TASKS.ROOT,
    })

    moveTaskInBoardCache(task, status)

    mutate(
      { url: URLS.tasks.updateStatus(task.id), item: { status } },
      {
        onSuccess: (res) => callbacks?.onSuccess?.(res),
        onError: (err) => {
          snapshot.forEach(([key, data]) => queryClient.setQueryData(key, data))
          callbacks?.onError?.(err)
        },
        onSettled: () => invalidateTasks(),
      },
    )
  }

  return { updateTaskStatus, isPending, error }
}
