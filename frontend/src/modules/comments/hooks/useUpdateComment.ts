import { URLS } from '@/shared/constants'
import { useUpdatePatch, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import { invalidateComments } from './invalidateComments'
import type { CommentResponseDto, UpdateCommentRequestDto } from '../types/dto'

export const useUpdateComment = () => {
  const { mutate, isPending, error } = useUpdatePatch<
    UpdateCommentRequestDto,
    CommentResponseDto,
    ErrorResponseDto
  >()

  const updateComment = (
    comment: CommentResponseDto,
    text: string,
    callbacks?: MutateCallbacks<CommentResponseDto, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.comments.update(comment.id), item: { comment: text } },
      {
        onSuccess: (res) => {
          invalidateComments(comment.taskId)
          callbacks?.onSuccess?.(res)
        },
        onError: callbacks?.onError,
      },
    )
  }

  return { updateComment, isPending, error }
}
