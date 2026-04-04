'use client'

import { brand } from '@/branding/default/brand'
import { BrandLogo } from '@/components/branding/brand-logo'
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
        <BrandLogo showText={false} />
        <div className="sidebar-brand-copy">
          <p className="sidebar-title">{brand.sidebarTitle}</p>
          <p className="brand-subtitle">{brand.sidebarSubtitle}</p>
        </div>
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

      <div className="sidebar-footer-box">
        <p className="sidebar-footer-label">Suporte</p>
        <p className="sidebar-footer-value">{brand.supportEmail}</p>
        <p className="sidebar-footer-value">{brand.supportPhone}</p>
      </div>
    </aside>
  )
}
