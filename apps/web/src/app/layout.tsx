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
  const lightTheme = brand.theme.light
  const darkTheme = brand.theme.dark

  const themeStyle = {
    '--background': lightTheme.background,
    '--foreground': lightTheme.foreground,
    '--card': lightTheme.card,
    '--card-muted': lightTheme.cardMuted,
    '--border': lightTheme.border,
    '--primary': lightTheme.primary,
    '--primary-foreground': lightTheme.primaryForeground,
    '--muted': lightTheme.muted,
    '--success': lightTheme.success,
    '--danger': lightTheme.danger,
    '--sidebar-bg': lightTheme.sidebarBackground,
    '--header-bg': lightTheme.headerBackground,
    '--footer-bg': lightTheme.footerBackground,
    '--dark-background': darkTheme.background,
    '--dark-foreground': darkTheme.foreground,
    '--dark-card': darkTheme.card,
    '--dark-card-muted': darkTheme.cardMuted,
    '--dark-border': darkTheme.border,
    '--dark-primary': darkTheme.primary,
    '--dark-primary-foreground': darkTheme.primaryForeground,
    '--dark-muted': darkTheme.muted,
    '--dark-success': darkTheme.success,
    '--dark-danger': darkTheme.danger,
    '--dark-sidebar-bg': darkTheme.sidebarBackground,
    '--dark-header-bg': darkTheme.headerBackground,
    '--dark-footer-bg': darkTheme.footerBackground,
    '--font-sans': brand.theme.fontSans,
    '--font-serif': brand.theme.fontSerif,
    '--font-mono': brand.theme.fontMono,
    '--radius': brand.theme.radius,
    '--shadow': brand.theme.shadow,
  } as CSSProperties

  return (
    <html lang="pt-BR" data-theme="light">
      <body className={`${fontSans.variable} ${fontSerif.variable} ${fontMono.variable}`} style={themeStyle}>{children}</body>
    </html>
  )
}
