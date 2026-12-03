import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import {
  TASK_STATUS_LABELS,
  TASK_STATUSES,
} from '@/modules/tasks/constants/task.constants'
import { taskStatusTokens } from '@/modules/tasks/constants/task.tokens'
import { Headline, Typography } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

import { dashboardTokens as t } from '../constants/dashboard.tokens'
import type { StatusCount } from '../types/dto'
import { toStatusCounts } from '../utils/dashboard.utils'

type StatusChartProps = { rows: StatusCount[] }

export const StatusChart = ({ rows }: StatusChartProps) => {
  const counts = toStatusCounts(rows)
  const data = TASK_STATUSES.map((status) => ({
    status,
    name: TASK_STATUS_LABELS[status],
    value: counts[status],
  }))
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className={t.card}>
      <Headline variant="h2" className={t.cardTitle}>
        Holat bo'yicha
      </Headline>

      {total === 0 ? (
        <Typography className={t.empty}>Hozircha topshiriq yo'q</Typography>
      ) : (
        <>
          <div className={t.chart.wrap}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="62%"
                  outerRadius="90%"
                  paddingAngle={2}
                  stroke="none"
                >
                  {data.map((item) => (
                    <Cell
                      key={item.status}
                      fill={taskStatusTokens[item.status].chart}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className={t.chart.center}>
              <Typography variant="span" className="text-2xl font-semibold">
                {total}
              </Typography>
              <Typography variant="span" className={t.cardMeta}>
                topshiriq
              </Typography>
            </div>
          </div>

          <ul className={t.chart.legend}>
            {data.map((item) => (
              <li key={item.status} className={t.chart.legendRow}>
                <Typography variant="p" className={t.chart.legendLabel}>
                  <span
                    className={cn(
                      'size-2.5 rounded-full',
                      taskStatusTokens[item.status].dot,
                    )}
                  />
                  {item.name}
                </Typography>
                <span className="font-medium">{item.value}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
