import { URLS } from '@/shared/constants'
import { useDelete, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import { invalidateComments } from './invalidateComments'
import type { CommentResponseDto } from '../types/dto'

export const useDeleteComment = () => {
  const { mutate, isPending, error } = useDelete<unknown, ErrorResponseDto>()

  const deleteComment = (
    comment: CommentResponseDto,
    callbacks?: MutateCallbacks<unknown, ErrorResponseDto>,
  ) => {
    mutate(URLS.comments.delete(comment.id), {
      onSuccess: (res) => {
        invalidateComments(comment.taskId)
        callbacks?.onSuccess?.(res)
      },
      onError: callbacks?.onError,
    })
  }

  return { deleteComment, isPending, error }
}
