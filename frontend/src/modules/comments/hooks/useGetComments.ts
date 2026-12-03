import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGetOne } from '@/shared/lib/api'

import type { CommentResponseDto } from '../types/dto'

export const useGetComments = (taskId?: string) => {
  const { data, isPending, error, refetch } = useGetOne<CommentResponseDto[]>(
    QUERY_KEYS.COMMENTS.BY_TASK(taskId ?? ''),
    URLS.comments.getAll(taskId ?? ''),
    !!taskId, // panel yopiq bo'lsa so'rov ketmaydi
  )
  return { comments: data ?? [], isPending, error, refetch }
}
