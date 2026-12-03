import { z } from 'zod'

export const COMMENT_MAX_LENGTH = 2000 // TZ: 1–2000 belgi

export const commentSchema = z.object({
  comment: z
    .string()
    .trim()
    .min(1, "Izoh bo'sh bo'lmasligi kerak")
    .max(COMMENT_MAX_LENGTH, `Izoh ${COMMENT_MAX_LENGTH} ta belgidan oshmasin`),
})

export type CommentFormTypes = z.infer<typeof commentSchema>
