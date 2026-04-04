import { brand } from '@/branding/default/brand'
import { ThemeToggle } from '@/components/theme/theme-toggle'

interface HeaderProps {
  title: string
  subtitle: string
}

function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, opacity: 0.5 }}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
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
            <IconSearch />
            <input className="search-input" placeholder={brand.searchPlaceholder} aria-label="Buscar no sistema" />
          </div>
          <div className="header-brand-chip">{brand.shortName}</div>
        </div>
      </div>
    </header>
  )
}
