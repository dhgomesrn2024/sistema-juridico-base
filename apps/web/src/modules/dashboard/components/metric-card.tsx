import type { DashboardMetric } from '@/modules/dashboard/types'

interface MetricCardProps {
  metric: DashboardMetric
}

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <div className="metric-card">
      <p className="metric-label">{metric.label}</p>
      <p className="metric-value">{metric.value}</p>
      <p className="muted-text" style={{ marginTop: 10 }}>{metric.helperText}</p>
    </div>
  )
}

