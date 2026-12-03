import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

const UI_ONLY_PARAMS = ['view']

export const useTaskFilters = () => {
  const [searchParams] = useSearchParams()
  return useMemo(() => {
    const next = new URLSearchParams(searchParams)
    UI_ONLY_PARAMS.forEach((key) => next.delete(key))
    return next
  }, [searchParams])
}
