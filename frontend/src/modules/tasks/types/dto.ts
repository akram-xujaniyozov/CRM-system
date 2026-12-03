export type TaskStatus = 'NEW' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export type TaskClientDto = {
  id: string
  fullName: string
  companyName: string | null
  phone: string
  isDeleted: boolean
}

export type TaskUserDto = {
  id: string
  firstName: string
  lastName: string
  isActive: boolean
}

export type TaskResponseDto = {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  dueDate: string | null
  isOverdue: boolean
  completedAt: string | null
  client: TaskClientDto
  assignedTo: TaskUserDto | null
  createdBy: Pick<TaskUserDto, 'id' | 'firstName' | 'lastName'>
  createdAt: string
  updatedAt: string
}

export type CreateTaskRequestDto = {
  title: string
  description?: string
  clientId: string
  assignedToId?: string | null
  priority?: TaskPriority
  dueDate?: string | null
}
export type UpdateTaskRequestDto = Partial<CreateTaskRequestDto>
export type UpdateTaskStatusRequestDto = { status: TaskStatus }
export type AssignTaskRequestDto = { assignedToId: string | null }

export type TaskActivityDto = {
  id: string
  fromStatus: TaskStatus | null
  toStatus: TaskStatus
  actor: Pick<TaskUserDto, 'id' | 'firstName' | 'lastName'>
  createdAt: string
}
