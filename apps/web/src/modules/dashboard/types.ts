export interface DashboardMetric {
  id: string
  label: string
  value: string
  helperText: string
}

export interface DashboardActivityItem {
  id: string
  title: string
  description: string
  dateLabel: string
}

export interface DashboardSummary {
  metrics: DashboardMetric[]
  officeSummary: {
    title: string
    description: string
  }
  recentActivities: DashboardActivityItem[]
}

