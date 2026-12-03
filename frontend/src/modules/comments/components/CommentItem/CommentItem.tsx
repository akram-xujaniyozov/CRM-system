import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/shared/components/ui'
import { formatDateTime, getErrorMessage } from '@/shared/utils'

import type { CommentItemProps } from './CommentItem.types'
import { commentsTokens } from '../../constants/comments.tokens'
import { useDeleteComment, useUpdateComment } from '../../hooks'
import { getCommentPermissions } from '../../utils/comment.permissions'
import { CommentForm } from '../CommentForm/CommentForm'

const t = commentsTokens.item

export const CommentItem = ({ comment, currentUser }: CommentItemProps) => {
  const [mode, setMode] = useState<'view' | 'edit' | 'delete'>('view')
  const [error, setError] = useState<string | null>(null)

  const { updateComment, isPending: isUpdating } = useUpdateComment()
  const { deleteComment, isPending: isDeleting } = useDeleteComment()

  const { canEdit, canDelete } = getCommentPermissions(comment, currentUser)
  const { user: author } = comment
  const initials =
    `${author.firstName[0] ?? ''}${author.lastName[0] ?? ''}`.toUpperCase()
  const isOwn = author.id === currentUser?.id

  const isEdited =
    new Date(comment.updatedAt).getTime() -
      new Date(comment.createdAt).getTime() >
    1000

  const handleSave = (text: string) => {
    if (text === comment.comment) {
      setMode('view')
      return
    }
    setError(null)
    updateComment(comment, text, {
      onSuccess: () => setMode('view'),
      onError: (e) => setError(getErrorMessage(e)),
    })
  }

  const handleDelete = () => {
    setError(null)
    deleteComment(comment, { onError: (e) => setError(getErrorMessage(e)) })
  }

  return (
    <li className={t.root}>
      <span className={t.avatar} aria-hidden="true">
        {initials}
      </span>

      <div className={t.body}>
        <div className={t.head}>
          <div className={t.meta}>
            <span className={t.author}>
              {author.firstName} {author.lastName}
              {isOwn && (
                <span className="ms-1 text-xs font-normal text-dark-40">
                  (siz)
                </span>
              )}
            </span>
            <time className={t.time} dateTime={comment.createdAt}>
              {formatDateTime(comment.createdAt)}
            </time>
            {isEdited && (
              <span
                className={t.time}
                title={`Tahrirlangan: ${formatDateTime(comment.updatedAt)}`}
              >
                · tahrirlangan
              </span>
            )}
          </div>

          {mode === 'view' && (canEdit || canDelete) && (
            <div className={t.actions}>
              {canEdit && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className={t.action}
                  aria-label="Izohni tahrirlash"
                  title="Tahrirlash"
                  onClick={() => {
                    setError(null)
                    setMode('edit')
                  }}
                >
                  <Pencil />
                </Button>
              )}
              {canDelete && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className={t.action}
                  aria-label="Izohni o'chirish"
                  title="O'chirish"
                  onClick={() => {
                    setError(null)
                    setMode('delete')
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>
          )}
        </div>

        {mode === 'edit' ? (
          <div className="mt-2">
            <CommentForm
              initialValue={comment.comment}
              submitLabel="Saqlash"
              isPending={isUpdating}
              error={error}
              autoFocus
              onSubmit={handleSave}
              onCancel={() => setMode('view')}
            />
          </div>
        ) : (
          <p className={t.text}>{comment.comment}</p>
        )}

        {mode === 'delete' && (
          <div
            className={t.confirm}
            role="alertdialog"
            aria-label="O'chirishni tasdiqlash"
          >
            <span>Izoh o'chirilsinmi?</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setMode('view')}
            >
              Bekor qilish
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={isDeleting}
              onClick={handleDelete}
            >
              O'chirish
            </Button>
          </div>
        )}

        {mode !== 'edit' && error && (
          <p role="alert" className={t.error}>
            {error}
          </p>
        )}
      </div>
    </li>
  )
}
