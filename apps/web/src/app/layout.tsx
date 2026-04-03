import './globals.css'
import type { Metadata } from 'next'
import { brand } from '@/branding/default/brand'
import type { CSSProperties } from 'react'
import { Fira_Code, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'

const fontSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
})

const fontSerif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const fontMono = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
})

export const metadata: Metadata = {
  title: brand.productName,
  description: `${brand.productName} - ${brand.footerText}`,
  icons: {
    icon: '/branding/default/logo-icon.png',
    shortcut: '/branding/default/logo-icon.png',
    apple: '/branding/default/logo-icon.png',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeStyle = {
    '--background': brand.theme.background,
    '--foreground': brand.theme.foreground,
    '--card': brand.theme.card,
    '--card-muted': brand.theme.cardMuted,
    '--border': brand.theme.border,
    '--primary': brand.theme.primary,
    '--primary-foreground': brand.theme.primaryForeground,
    '--muted': brand.theme.muted,
    '--success': brand.theme.success,
    '--danger': brand.theme.danger,
    '--sidebar-bg': brand.theme.sidebarBackground,
    '--header-bg': brand.theme.headerBackground,
    '--footer-bg': brand.theme.footerBackground,
    '--font-sans': brand.theme.fontSans,
    '--font-serif': brand.theme.fontSerif,
    '--font-mono': brand.theme.fontMono,
    '--radius': brand.theme.radius,
    '--shadow': brand.theme.shadow,
  } as CSSProperties

  return (
    <html lang="pt-BR">
      <body className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable}`} style={themeStyle}>{children}</body>
    </html>
  )
}
