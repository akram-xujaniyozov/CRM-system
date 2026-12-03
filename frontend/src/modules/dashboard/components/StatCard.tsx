import type { LucideIcon } from 'lucide-react'

import { cn } from '@/shared/utils'

import { dashboardTokens as t } from '../constants/dashboard.tokens'

export type StatCardProps = {
  label: string
  value: number
  icon: LucideIcon
  tone?: keyof typeof t.stat.tone
  hint?: string
}

export const StatCard = ({
  label,
  value,
  icon: Icon,
  tone = 'default',
  hint,
}: StatCardProps) => (
  <div className={t.stat.root}>
    <div className="min-w-0">
      <p className={t.stat.label}>{label}</p>
      <p className={t.stat.value}>{value}</p>
      {hint && <p className={t.stat.hint}>{hint}</p>}
    </div>
    <span className={cn(t.stat.icon, t.stat.tone[tone])}>
      <Icon />
    </span>
  </div>
)
