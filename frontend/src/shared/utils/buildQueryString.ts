type Primitive = string | number | boolean | null | undefined

export const buildQueryString = (params: Record<string, Primitive>) => {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value === '' || value === null || value === undefined) return
    search.set(key, String(value))
  })
  return search.toString()
}
