/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

export function formatPhoneNumber(phone: string | null | undefined): string {
  if (!phone) return ''
  const digits = phone.replace(/\D/g, '').replace(/^998/, '').slice(0, 9)
  if (digits.length < 9) return phone
  return digits.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/, '+998 $1 $2 $3 $4')
}
