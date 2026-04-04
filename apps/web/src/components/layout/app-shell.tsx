import { Header } from '@/components/layout/header'
import { Sidebar } from '@/components/layout/sidebar'
import { brand } from '@/branding/default/brand'

interface AppShellProps {
  title: string
  subtitle: string
  children: React.ReactNode
}

export function AppShell({ title, subtitle, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="app-main">
        <Header title={title} subtitle={subtitle} />

        <section className="app-content">{children}</section>

        <footer className="app-footer">
          <div>
            <strong>{brand.name}</strong>
            <p className="muted-text footer-text">{brand.footerText}</p>
          </div>
          <div className="footer-signature-block">
            <p className="muted-text footer-text">{brand.footerSecondaryText}</p>
          </div>
        </footer>
      </main>
    </div>
  )
}
