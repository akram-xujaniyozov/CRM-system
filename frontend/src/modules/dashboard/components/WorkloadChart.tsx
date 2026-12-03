import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { dashboardTokens as t } from '../constants/dashboard.tokens'

type WorkloadChartProps = {
  data: { userId: string; fullName: string; openTasks: number }[]
}

export const WorkloadChart = ({ data }: WorkloadChartProps) => (
  <div className={t.card}>
    <h2 className={t.cardTitle}>Xodimlar yuklamasi</h2>
    {data.length === 0 ? (
      <p className={t.empty}>Biriktirilgan ochiq topshiriq yo'q</p>
    ) : (
      <div style={{ height: Math.max(data.length * 40, 120) }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 0, right: 12 }}
          >
            <XAxis type="number" allowDecimals={false} hide />
            <YAxis
              type="category"
              dataKey="fullName"
              width={110}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(0,0,0,0.04)' }}
              formatter={(v) => [v, 'Ochiq topshiriq']}
            />
            <Bar
              dataKey="openTasks"
              fill="#3b82f6"
              radius={[0, 4, 4, 0]}
              barSize={18}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )}
  </div>
)
