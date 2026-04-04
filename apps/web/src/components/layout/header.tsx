import { brand } from '@/branding/default/brand'
import { ThemeToggle } from '@/components/theme/theme-toggle'

interface HeaderProps {
  title: string
  subtitle: string
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-row">
        <div>
          <div className="header-badge">{brand.headerBadge}</div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>

        <div className="header-tools">
          <ThemeToggle />
          <div className="search-card">
            <span>🔎</span>
            <input className="search-input" placeholder={brand.searchPlaceholder} />
          </div>
          <div className="header-brand-chip">{brand.shortName}</div>
        </div>
      </div>
    </header>
  )
}
