import * as z from 'zod'

export const passwordSchema = z.object({
  currentPassword: z
    .string()
    .trim()
    .min(8, "Parol kamida 8 ta belgidan iborat bo'lishi kerak"),
  newPassword: z
    .string()
    .trim()
    .min(8, "Parol kamida 8 ta belgidan iborat bo'lishi kerak"),
})

export const passwordDefaultValues = {
  currentPassword: '',
  newPassword: '',
}

export type PasswordFormTypes = z.infer<typeof passwordSchema>
