import { z } from 'zod'

export const clientSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Ism kamida 2 ta belgidan iborat bo'lishi kerak"),
  companyName: z.string().trim().optional().or(z.literal('')),
  phone: z
    .string()
    .trim()
    .regex(/^\+998\d{9}$/, "Telefon +998XXXXXXXXX formatida bo'lishi kerak"),
  email: z.string().trim().email("Email noto'g'ri formatda").or(z.literal('')),
  address: z.string().trim().optional().or(z.literal('')),
  description: z.string().trim().optional().or(z.literal('')),
})

export type ClientFormTypes = z.infer<typeof clientSchema>

export const clientDefaultValues: ClientFormTypes = {
  fullName: '',
  companyName: '',
  phone: '+998',
  email: '',
  address: '',
  description: '',
}
