// components/CommentForm/CommentForm.tsx
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { Button } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

import type { CommentFormProps } from './CommentForm.types'
import { commentsTokens } from '../../constants/comments.tokens'
import {
  COMMENT_MAX_LENGTH,
  commentSchema,
  type CommentFormTypes,
} from '../../schemas/comment.schema'

const t = commentsTokens.form

export const CommentForm = ({
  initialValue = '',
  placeholder = 'Izoh yozing...',
  submitLabel,
  isPending,
  error,
  autoFocus,
  onSubmit,
  onCancel,
}: CommentFormProps) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, isDirty },
  } = useForm<CommentFormTypes>({
    defaultValues: { comment: initialValue },
    resolver: zodResolver(commentSchema),
    mode: 'onChange',
  })

  const { length } = watch('comment')
  const submit = handleSubmit(({ comment }) => onSubmit(comment))

  return (
    <form noValidate onSubmit={submit} className={t.root}>
      <textarea
        {...register('comment')}
        autoFocus={autoFocus}
        rows={3}
        placeholder={placeholder}
        disabled={isPending}
        aria-invalid={!!errors.comment}
        aria-label="Izoh matni"
        className={t.textarea}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault()
            void submit()
          }
          if (e.key === 'Escape' && onCancel) onCancel()
        }}
      />

      {(error || errors.comment?.message) && (
        <p role="alert" className={t.error}>
          {error ?? errors.comment?.message}
        </p>
      )}

      <div className={t.footer}>
        <span
          className={cn(
            length > COMMENT_MAX_LENGTH ? t.counterOver : t.counter,
          )}
        >
          {length}/{COMMENT_MAX_LENGTH}
          <span className={cn(t.hint, 'ms-3')}>Ctrl+Enter — yuborish</span>
        </span>
        <div className={t.buttons}>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Bekor qilish
            </Button>
          )}
          <Button
            type="submit"
            variant="success"
            disabled={!isValid || !isDirty || isPending}
          >
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  )
}
