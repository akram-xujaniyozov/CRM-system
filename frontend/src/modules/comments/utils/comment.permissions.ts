import type { UserRole } from '@/modules/users/types/dto'

import type { CommentResponseDto } from '../types/dto'

export type CommentActor = { id: string; role: UserRole }

export const getCommentPermissions = (
  comment: CommentResponseDto,
  user?: CommentActor | null,
) => {
  const isAuthor = !!user && comment.user.id === user.id
  return {
    canEdit: isAuthor,
    canDelete: isAuthor || user?.role === 'ADMIN',
  }
}
