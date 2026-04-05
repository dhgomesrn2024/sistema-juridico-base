export const dynamic = 'force-dynamic'

import { AppShell } from '@/components/layout/app-shell'
import { RecentActivity } from '@/modules/dashboard/components/recent-activity'
import { MetricCard } from '@/modules/dashboard/components/metric-card'
import { getDashboardSummary } from '@/modules/dashboard/data/get-dashboard-summary'

export default async function DashboardPage() {
  const summary = await getDashboardSummary()

  return (
    <AppShell
      title="Dashboard"
      subtitle="Resumo simples do escritório, fácil de entender e de evoluir depois."
    >
      <div className="metric-grid">
        {summary.metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="page-card">
        <h2>{summary.officeSummary.title}</h2>
        <p className="muted-text">
          {summary.officeSummary.description}
        </p>
      </div>

      <RecentActivity items={summary.recentActivities} />
    </AppShell>
  )
}
