import { URLS, QUERY_KEYS } from '@/shared/constants'
import { useGet } from '@/shared/lib/api'

import type { DashboardSummaryDto } from '../types/dto'

export const useGetDashboardSummary = () => {
  const {
    data: summary,
    isPending,
    error,
    refetch,
  } = useGet<DashboardSummaryDto>(
    QUERY_KEYS.DASHBOARD.SUMMARY,
    URLS.dashboard.summary,
    { enabledLoad: true, staleTime: 30_000 },
  )
  return { summary, isPending, error, refetch }
}
