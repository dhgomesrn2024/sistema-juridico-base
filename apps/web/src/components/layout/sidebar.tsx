'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigationItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/clientes', label: 'Clientes' },
  { href: '/processos', label: 'Processos' },
  { href: '/financeiro', label: 'Financeiro' },
  { href: '/importacao-pje', label: 'Importação PJe' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="app-sidebar">
      <div className="brand-box">
        <p className="brand-title">Sistema Jurídico Base</p>
        <p className="brand-subtitle">Modelo profissional para replicar por advogado</p>
      </div>

      <nav className="nav-list">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link key={item.href} href={item.href} className={`nav-link${isActive ? ' active' : ''}`}>
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
