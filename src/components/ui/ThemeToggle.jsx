import { useTheme } from '../../hooks/useTheme'

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'الوضع الفاتح' : 'الوضع الليلي'}
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm text-button transition-all active:scale-90 dark:bg-white/10"
    >
      <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
    </button>
  )
}

export default ThemeToggle
