import { URLS } from '@/shared/constants'
import { useCreateByUrl, type ErrorResponseDto } from '@/shared/lib/api'
import type { MutateCallbacks } from '@/shared/lib/api/types'

import { invalidateComments } from './invalidateComments'
import type { CommentResponseDto, CreateCommentRequestDto } from '../types/dto'

export const useCreateComment = () => {
  const { mutate, isPending, error } = useCreateByUrl<
    CreateCommentRequestDto,
    CommentResponseDto,
    ErrorResponseDto
  >()

  const createComment = (
    taskId: string,
    data: CreateCommentRequestDto,
    callbacks?: MutateCallbacks<CommentResponseDto, ErrorResponseDto>,
  ) => {
    mutate(
      { url: URLS.comments.create(taskId), item: data },
      {
        onSuccess: (res) => {
          invalidateComments(taskId)
          callbacks?.onSuccess?.(res)
        },
        onError: callbacks?.onError,
      },
    )
  }

  return { createComment, isPending, error }
}
