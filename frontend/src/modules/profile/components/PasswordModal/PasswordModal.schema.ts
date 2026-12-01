/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import * as z from 'zod'

export const passwordSchema = z.object({
  oldPassword: z
    .string()
    .trim()
    .min(8, "Parol kamida 8 ta belgidan iborat bo'lishi kerak"),
  newPassword: z
    .string()
    .trim()
    .min(8, "Parol kamida 8 ta belgidan iborat bo'lishi kerak"),
})

export const passwordDefaultValues = {
  oldPassword: '',
  newPassword: '',
}

export type PasswordFormTypes = z.infer<typeof passwordSchema>
