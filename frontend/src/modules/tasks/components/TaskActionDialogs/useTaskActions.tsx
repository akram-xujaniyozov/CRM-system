import { useCallback, useState } from 'react'

import { ConfirmDialog } from '@/shared/components/custom'
import { getErrorMessage } from '@/shared/utils'

import type { ApiError } from './useTaskActions.types'
import { useCreateTask, useDeleteTask, useUpdateTask } from '../../hooks'
import type { TaskFormTypes } from '../../schemas/task.schema'
import type { TaskResponseDto } from '../../types/dto'
import { toCreateTaskDto, toUpdateTaskDto } from '../../utils/task.mapper'
import { TaskModal } from '../TaskModal'

export const useTaskActions = () => {
  const { createTask, isPending: isCreating } = useCreateTask()
  const { updateTask, isPending: isUpdating } = useUpdateTask()
  const { deleteTask, isPending: isDeleting } = useDeleteTask()

  const [modal, setModal] = useState<{
    open: boolean
    task: TaskResponseDto | null
  }>({ open: false, task: null })
  const [deletingTask, setDeletingTask] = useState<TaskResponseDto | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const openCreate = useCallback(() => {
    setFormError(null)
    setModal({ open: true, task: null })
  }, [])

  const openEdit = useCallback((task: TaskResponseDto) => {
    setFormError(null)
    setModal({ open: true, task })
  }, [])

  const askDelete = useCallback((task: TaskResponseDto) => {
    setDeleteError(null)
    setDeletingTask(task)
  }, [])

  const setModalOpen = (open: boolean) =>
    setModal((prev) => ({ ...prev, open }))

  const handleSubmit = (data: TaskFormTypes) => {
    setFormError(null)
    const callbacks = {
      onSuccess: () => setModalOpen(false),
      onError: (error: ApiError) => setFormError(getErrorMessage(error)),
    }

    if (modal.task) {
      const dto = toUpdateTaskDto(data, modal.task)
      if (Object.keys(dto).length === 0) {
        setModalOpen(false)
        return
      }
      updateTask(modal.task.id, dto, callbacks)
    } else {
      createTask(toCreateTaskDto(data), callbacks)
    }
  }

  const handleConfirmDelete = () => {
    if (!deletingTask) return
    setDeleteError(null)
    deleteTask(deletingTask.id, {
      onSuccess: () => setDeletingTask(null),
      onError: (error) => setDeleteError(getErrorMessage(error)),
    })
  }

  const dialogs = (
    <>
      <TaskModal
        open={modal.open}
        onOpenChange={setModalOpen}
        task={modal.task}
        isPending={isCreating || isUpdating}
        submitError={formError}
        onSubmit={handleSubmit}
      />
      <ConfirmDialog
        open={!!deletingTask}
        onOpenChange={(open) => !open && setDeletingTask(null)}
        title="Topshiriqni o'chirish"
        description={`«${deletingTask?.title}» o'chirilsinmi? Uning izohlari ham ko'rinmaydigan bo'ladi.`}
        isPending={isDeleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
      />
    </>
  )

  return { openCreate, openEdit, askDelete, dialogs }
}
