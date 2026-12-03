import type { TaskFormTypes } from '../schemas/task.schema'
import type {
  CreateTaskRequestDto,
  TaskResponseDto,
  UpdateTaskRequestDto,
} from '../types/dto'

export const toTaskFormValues = (task: TaskResponseDto): TaskFormTypes => ({
  title: task.title,
  description: task.description ?? '',
  clientId: task.client.id,
  assignedToId: task.assignedTo?.id ?? '',
  priority: task.priority,
  dueDate: task.dueDate?.slice(0, 10) ?? '',
})

export const toCreateTaskDto = (d: TaskFormTypes): CreateTaskRequestDto => ({
  title: d.title,
  description: d.description || undefined,
  clientId: d.clientId,
  assignedToId: d.assignedToId || null,
  priority: d.priority,
  dueDate: d.dueDate || null,
})

export const toUpdateTaskDto = (
  d: TaskFormTypes,
  task: TaskResponseDto,
): UpdateTaskRequestDto => {
  const initial = toTaskFormValues(task)
  const dto: UpdateTaskRequestDto = {}

  if (d.title !== initial.title) dto.title = d.title
  if (d.description !== initial.description) dto.description = d.description
  if (d.clientId !== initial.clientId) dto.clientId = d.clientId
  if (d.assignedToId !== initial.assignedToId)
    dto.assignedToId = d.assignedToId || null
  if (d.priority !== initial.priority) dto.priority = d.priority
  if (d.dueDate !== initial.dueDate) dto.dueDate = d.dueDate || null

  return dto
}
