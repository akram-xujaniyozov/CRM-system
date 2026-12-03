type ApiError = { response?: { data?: { message?: string | string[] } } }

export const getErrorMessage = (
  error: ApiError,
  fallback = "Xatolik yuz berdi. Qayta urinib ko'ring.",
) => {
  const message = error.response?.data?.message
  return Array.isArray(message) ? message.join(', ') : message || fallback
}
