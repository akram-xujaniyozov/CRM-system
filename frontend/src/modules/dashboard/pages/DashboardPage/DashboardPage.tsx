// modules/dashboard/pages/DashboardPage/DashboardPage.tsx
import { Button } from '@/shared/components/ui'
import { cn } from '@/shared/utils'

import { StatCard } from '../../components/StatCard'
import { StatusChart } from '../../components/StatusChart'
import { TaskListCard } from '../../components/TaskListCard'
import { WorkloadChart } from '../../components/WorkloadChart'
import { dashboardTokens as t } from '../../constants/dashboard.tokens'
import { useGetDashboardSummary, useGetDashboardTasks } from '../../hooks'
import {
  buildStatCards,
  dashboardDescription,
  toWorkloadRows,
} from '../../utils/dashboard.utils'

export const DashboardPage = () => {
  const { summary, isPending, error, refetch } = useGetDashboardSummary()
  const recent = useGetDashboardTasks('recent')
  const overdue = useGetDashboardTasks('overdue')

  if (error) {
    return (
      <div className={t.error} role="alert">
        Dashboard ma'lumotlarini yuklashda xatolik yuz berdi.
        <Button variant="outline" onClick={() => refetch()}>
          Qayta urinish
        </Button>
      </div>
    )
  }

  const isManager = summary?.role === 'MANAGER'

  return (
    <section className={t.root}>
      <header className={t.header}>
        <h1 className={t.title}>Dashboard</h1>
        <p className={t.description}>
          {summary ? dashboardDescription[summary.role] : 'Yuklanmoqda...'}
        </p>
      </header>

      <div className={t.stats}>
        {isPending || !summary
          ? [0, 1, 2, 3].map((i) => (
              <div key={i} className={cn(t.skeleton, 'h-28')} />
            ))
          : buildStatCards(summary)?.map((card) => (
              <StatCard key={card.label} {...card} />
            ))}
      </div>

      <div className={t.row}>
        {summary ? (
          <StatusChart rows={summary.tasks.byStatus} />
        ) : (
          <div className={cn(t.skeleton, 'h-80')} />
        )}
        <TaskListCard
          className={t.span2}
          title="Oxirgi topshiriqlar"
          tasks={recent.tasks}
          isPending={recent.isPending}
          emptyText="Hozircha topshiriq yo'q"
        />
      </div>

      <div className={t.row}>
        {summary?.role === 'MANAGER' && (
          <WorkloadChart data={toWorkloadRows(summary.employeeWorkload)} />
        )}
        <TaskListCard
          className={isManager ? t.span2 : t.span3}
          title="Muddati o'tgan topshiriqlar"
          tasks={overdue.tasks}
          isPending={overdue.isPending}
          emptyText="Muddati o'tgan topshiriq yo'q"
        />
      </div>
    </section>
  )
}
