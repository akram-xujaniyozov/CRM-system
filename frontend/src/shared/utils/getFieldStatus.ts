/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { FieldValues, FormState } from 'react-hook-form'

export type FieldStatus = 'default' | 'error' | 'success'

export const getFieldStatus = <T extends FieldValues>(
  field: keyof T,
  formState: Pick<FormState<T>, 'touchedFields' | 'dirtyFields' | 'errors'>
): FieldStatus => {
  const { touchedFields, dirtyFields, errors } = formState

  if (!touchedFields[field as keyof typeof touchedFields]) return 'default'
  if (errors[field as keyof typeof errors]) return 'error'
  return dirtyFields[field as keyof typeof dirtyFields] ? 'success' : 'default'
}
