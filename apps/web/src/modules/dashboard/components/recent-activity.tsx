import type { DashboardActivityItem } from '@/modules/dashboard/types'

interface RecentActivityProps {
  items: DashboardActivityItem[]
}

export function RecentActivity({ items }: RecentActivityProps) {
  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <h2 style={{ margin: 0 }}>Atividades recentes</h2>
          <p className="muted-text" style={{ marginTop: 8 }}>
            Aqui aparecerão os últimos movimentos importantes do escritório.
          </p>
        </div>
      </div>

      <div className="placeholder-list">
        {items.map((item) => (
          <div key={item.id} className="placeholder-item">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
              <div>
                <strong>{item.title}</strong>
                <p className="muted-text" style={{ margin: '8px 0 0' }}>{item.description}</p>
              </div>

              <span className="muted-text" style={{ whiteSpace: 'nowrap' }}>{item.dateLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

