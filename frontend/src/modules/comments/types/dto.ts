export type CommentAuthorDto = {
  id: string
  firstName: string
  lastName: string
}

export type CommentResponseDto = {
  id: string
  taskId: string
  comment: string
  user: CommentAuthorDto
  createdAt: string
  updatedAt: string
}

export type CreateCommentRequestDto = { comment: string }
export type UpdateCommentRequestDto = { comment: string }
