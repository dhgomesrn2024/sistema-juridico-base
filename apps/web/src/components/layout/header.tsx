interface HeaderProps {
  title: string
  subtitle: string
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-row">
        <div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>

        <div className="search-card">
          <span>🔎</span>
          <input className="search-input" placeholder="Busca geral do sistema" />
        </div>
      </div>
    </header>
  )
}

