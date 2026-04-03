import { Header } from '@/components/layout/header'
import { Sidebar } from '@/components/layout/sidebar'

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
      </main>
    </div>
  )
}

