import { useEffect, useRef, useState } from 'react'

import { useMe } from '@/modules/auth/hooks'
import { Button } from '@/shared/components/ui'
import { getErrorMessage } from '@/shared/utils'

import { commentsTokens as t } from '../../constants/comments.tokens'
import { useCreateComment, useGetComments } from '../../hooks'
import { CommentForm } from '../CommentForm/CommentForm'
import { CommentItem } from '../CommentItem/CommentItem'

export const CommentsPanel = ({ taskId }: { taskId: string }) => {
  const { user } = useMe()
  const { comments, isPending, error, refetch } = useGetComments(taskId)
  const { createComment, isPending: isCreating } = useCreateComment()

  const [formKey, setFormKey] = useState(0)
  const [createError, setCreateError] = useState<string | null>(null)

  const listRef = useRef<HTMLDivElement>(null)
  const prevCount = useRef(0)
  useEffect(() => {
    const el = listRef.current
    if (el && comments.length > prevCount.current) {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: prevCount.current === 0 ? 'auto' : 'smooth',
      })
    }
    prevCount.current = comments.length
  }, [comments.length])

  const handleCreate = (text: string) => {
    setCreateError(null)
    createComment(
      taskId,
      { comment: text },
      {
        onSuccess: () => setFormKey((key) => key + 1),
        onError: (e) => setCreateError(getErrorMessage(e)),
      },
    )
  }

  return (
    <div className={t.root}>
      <div ref={listRef} className={t.list}>
        {isPending &&
          [0, 1, 2].map((i) => <div key={i} className={t.skeleton} />)}

        {error && (
          <div role="alert" className={t.error}>
            Izohlarni yuklashda xatolik yuz berdi.
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => refetch()}
            >
              Qayta urinish
            </Button>
          </div>
        )}

        {!isPending && !error && comments.length === 0 && (
          <p className={t.empty}>
            Hozircha izoh yo'q. Birinchi izohni siz yozing.
          </p>
        )}

        {comments.length > 0 && (
          <ul className="flex flex-col gap-5">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                currentUser={user}
              />
            ))}
          </ul>
        )}
      </div>

      <div className={t.composer}>
        <CommentForm
          key={formKey}
          submitLabel="Yuborish"
          placeholder="Izoh yozing..."
          isPending={isCreating}
          error={createError}
          autoFocus={formKey > 0}
          onSubmit={handleCreate}
        />
      </div>
    </div>
  )
}
