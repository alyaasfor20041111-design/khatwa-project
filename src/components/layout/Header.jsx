import { useCallback, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainLinks } from '../../data/navigation'
import Logo from '../ui/Logo'
import ThemeToggle from '../ui/ThemeToggle'
import TopBar from './TopBar'
import MobileMenu from './MobileMenu'

const linkClass = ({ isActive }) =>
  `px-6 py-2 text-sm font-bold transition-all ${isActive ? 'text-button' : 'text-primaryHeading hover:text-button dark:text-white/90'}`

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header className="sticky top-0 left-0 z-[100] w-full font-primary">
      <TopBar />

      <nav className="border-b border-border/20 bg-card/70 px-6 py-3 backdrop-blur-md transition-colors duration-500 md:px-12 dark:border-white/5 dark:bg-nav-dark/90">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between">
          <Logo className="w-20 brightness-110 md:w-25" />

          <ul className="hidden items-center gap-1 lg:flex">
            {mainLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 md:gap-6">
            <ThemeToggle />

            <div className="hidden items-center gap-4 md:flex">
              <Link to="/login" className="px-4 text-sm font-bold text-primaryHeading dark:text-white">
                تسجيل الدخول
              </Link>
              <Link to="/signup" className="rounded-xl bg-button px-4 py-2 text-sm font-bold text-button-text-dark transition-all active:scale-95">
                إنشاء حساب
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="فتح القائمة"
              aria-expanded={menuOpen}
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-primaryHeading lg:hidden dark:text-white"
            >
              <i className="fa-solid fa-bars-staggered text-xl" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  )
}

export default Header
