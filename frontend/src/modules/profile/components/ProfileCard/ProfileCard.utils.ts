/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

export const getInitials = (fullName: string | null | undefined) =>
  fullName
    ?.split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() ?? ''
