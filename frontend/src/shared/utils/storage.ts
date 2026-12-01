/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import type { KeyLocalStorage } from '@/shared/types'

export const getLocalstorage = (key: KeyLocalStorage): string | null => {
  return localStorage.getItem(key)
}

export const setLocalstorage = (key: KeyLocalStorage, value: string): void => {
  localStorage.setItem(key, value)
}

export const clearLocalStorage = (): void => {
  localStorage.clear()
}
