import type { CommentResponseDto } from '../../types/dto'
import type { CommentActor } from '../../utils/comment.permissions'

export type CommentItemProps = {
  comment: CommentResponseDto
  currentUser?: CommentActor | null
}
