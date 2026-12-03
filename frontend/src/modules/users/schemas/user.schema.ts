// modules/users/schemas/user.schema.ts
import { z } from 'zod'

const PHONE_REGEX = /^\+998\d{9}$/

export const passwordRule = z
  .string()
  .min(8, "Parol kamida 8 ta belgidan iborat bo'lsin")
  .regex(/[A-Za-z]/, "Parolda kamida bitta harf bo'lsin")
  .regex(/\d/, "Parolda kamida bitta raqam bo'lsin")

const baseFields = {
  firstName: z
    .string()
    .trim()
    .min(2, "Ism kamida 2 ta belgidan iborat bo'lsin"),
  lastName: z
    .string()
    .trim()
    .min(2, "Familiya kamida 2 ta belgidan iborat bo'lsin"),
  email: z.string().trim().toLowerCase().email("Email noto'g'ri formatda"),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v === '' || PHONE_REGEX.test(v),
      "Telefon +998XXXXXXXXX formatida bo'lsin",
    ),
  role: z.enum(['ADMIN', 'MANAGER', 'EMPLOYEE']),
}

export const createUserSchema = z.object({
  ...baseFields,
  password: passwordRule,
})
export const editUserSchema = z.object({ ...baseFields, password: z.string() }) // tahrirlashda parol yo'q
export const resetPasswordSchema = z.object({ password: passwordRule })

export type UserFormTypes = z.infer<typeof createUserSchema>
export type ResetPasswordFormTypes = z.infer<typeof resetPasswordSchema>

export const userDefaultValues: UserFormTypes = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  role: 'EMPLOYEE',
  password: '',
}
