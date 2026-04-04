'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'hm-theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY) as 'light' | 'dark' | null
    const initialTheme = savedTheme || 'light'

    document.documentElement.dataset.theme = initialTheme
    setTheme(initialTheme)
  }, [])

  const handleToggle = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem(STORAGE_KEY, nextTheme)
    setTheme(nextTheme)
  }

  return (
    <button type="button" className="theme-toggle-button" onClick={handleToggle}>
      {theme === 'light' ? '🌙 Escuro' : '☀️ Claro'}
    </button>
  )
}

