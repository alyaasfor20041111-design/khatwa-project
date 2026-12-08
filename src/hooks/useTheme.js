import { useState } from 'react'

const root = document.documentElement

export function useTheme() {
  const [isDark, setIsDark] = useState(() => root.classList.contains('dark'))

  const toggleTheme = () => {
    const next = !isDark
    root.classList.toggle('dark', next)
    localStorage.setItem('color-theme', next ? 'dark' : 'light')
    setIsDark(next)
  }

  return { isDark, toggleTheme }
}
