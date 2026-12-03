import { format, isToday } from 'date-fns'

const DATE_FORMAT_DAY_MONTH_YEAR = 'dd-MM-yyyy'
const TIME_FORMAT_HOUR_MINUTE_SECOND = 'kk:mm:ss'

export function formatSmartTime(date: number) {
  const dateObj = new Date(date)

  if (isToday(dateObj)) {
    return format(dateObj, 'HH:mm')
  }

  return format(dateObj, 'P')
}

export function formatDate(date: Date | string) {
  if (!date) return '-'
  return format(new Date(date), DATE_FORMAT_DAY_MONTH_YEAR)
}

export function formatTime(date: Date | string) {
  if (!date) return '-'
  return format(new Date(date), TIME_FORMAT_HOUR_MINUTE_SECOND)
}

export function formatDateTime(date: Date | string) {
  if (!date) return '-'
  return `${formatDate(date)} ${formatTime(date)}`
}

export function formatRentDate(date: Date | string) {
  if (!date) return '-'
  return format(new Date(date), 'yyyy-MM-dd')
}
