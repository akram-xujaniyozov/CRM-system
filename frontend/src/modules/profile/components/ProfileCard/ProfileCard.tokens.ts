/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { ProfileCardTokens } from './ProfileCard.types'

export const profileCardTokens: ProfileCardTokens = {
  root: 'flex w-full max-w-xl flex-col gap-6 rounded-xl border border-neutral-40 bg-neutral-10 p-6 mt-3 shadow-lg',
  header: 'flex items-center gap-4',
  avatar: 'size-16',
  avatarFallback: 'bg-green-40 text-xl font-bold text-neutral-10',
  headerInfo: 'flex flex-col',
  name: 'text-lg font-bold text-dark-40',
  role: 'text-sm text-dark-10',
  fields: 'grid grid-cols-2 gap-x-6 gap-y-5',
  button: 'self-start',
}
