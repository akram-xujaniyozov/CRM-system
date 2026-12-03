// modules/tasks/schemas/task.schema.ts
import { z } from 'zod'

import { todayInTashkent } from '../utils/task.utils'

export const TITLE_MIN = 3 // TZ: 3–200 belgi
export const TITLE_MAX = 200
export const DESCRIPTION_MAX = 5000

export const getTaskSchema = (isCreate: boolean) =>
  z.object({
    title: z
      .string()
      .trim()
      .min(TITLE_MIN, `Sarlavha kamida ${TITLE_MIN} ta belgidan iborat bo'lsin`)
      .max(TITLE_MAX, `Sarlavha ${TITLE_MAX} ta belgidan oshmasin`),
    description: z
      .string()
      .trim()
      .max(DESCRIPTION_MAX, `Tavsif ${DESCRIPTION_MAX} ta belgidan oshmasin`),
    clientId: z.string().min(1, 'Mijozni tanlang'),
    assignedToId: z.string(), // "" = biriktirilmagan
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
    dueDate: z
      .string()
      .refine(
        (value) => !isCreate || value === '' || value >= todayInTashkent(),
        {
          message: "Muddat o'tmishdagi sana bo'lishi mumkin emas",
        },
      ),
  })

export type TaskFormTypes = z.infer<ReturnType<typeof getTaskSchema>>

export const taskDefaultValues: TaskFormTypes = {
  title: '',
  description: '',
  clientId: '',
  assignedToId: '',
  priority: 'MEDIUM',
  dueDate: '',
}
