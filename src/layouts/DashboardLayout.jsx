import { useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useMatches, useNavigate } from 'react-router-dom'
import { useStoredState } from '../hooks/useStoredState'
import ThemeToggle from '../components/ui/ThemeToggle'
import logo from '../assets/images/logo/logo.png'
import { currentUser, dashboardLinks, fullName } from '../data/dashboard'

const linkClass = ({ isActive }) =>
  `group flex items-center rounded-xl px-4 py-3 font-bold transition-all duration-200 ${
    isActive ? 'border border-button-hover bg-button/10 text-button-title dark:text-card [&_.icon]:text-button' : 'border border-transparent text-button-title hover:bg-gray-50 dark:text-card dark:hover:bg-white/5'
  }`

function Sidebar({ open, onToggle }) {
  return (
    <aside
      aria-label="القائمة الجانبية"
      className={`fixed top-0 right-0 z-40 h-screen w-64 border-l border-gray-100 bg-white transition-transform duration-300 dark:border-border-dark dark:bg-bg-dark ${open ? '' : 'translate-x-full'}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={open ? 'إخفاء القائمة' : 'إظهار القائمة'}
        className={`absolute top-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-gray-100 bg-white text-gray-400 shadow-sm transition-all hover:text-button dark:border-border-dark dark:bg-surface-dark dark:text-button ${open ? '-left-3' : '-left-9'}`}
      >
        <i className={`fa-solid ${open ? 'fa-chevron-right' : 'fa-chevron-left'} text-[10px]`} />
      </button>

      <div className="flex h-full flex-col justify-between overflow-y-auto px-4 py-6">
        <div>
          <div className="mb-8 flex flex-col items-center">
            <Link to="/" className="mb-5">
              <img src={logo} alt="شعار خطوة" className="w-25" />
            </Link>
            <div className="h-[1px] w-full bg-gray-100 opacity-70 dark:bg-border-dark" />
          </div>
          <p className="mb-4 px-4 text-secondary font-bold text-gray-400 uppercase dark:text-card/60">الرئيسية</p>
          <ul className="space-y-1">
            {dashboardLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end className={linkClass}>
                  <span className="icon flex w-6 justify-center text-gray-400 group-hover:text-button dark:text-button/60">
                    <i className={`fa-solid ${link.icon} text-sm`} />
                  </span>
                  <span className="ms-3 text-sm">{link.label}</span>
                  {link.badge && <span className="ms-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">{link.badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-1">
          <Link to="/" className="group flex items-center rounded-xl px-4 py-3 text-red-500 transition-all duration-200 hover:bg-red-50 dark:hover:bg-red-500/10">
            <span className="flex w-6 justify-center text-red-400">
              <i className="fa-solid fa-arrow-right-from-bracket text-sm" />
            </span>
            <span className="ms-3 text-sm font-medium">تسجيل الخروج</span>
          </Link>
          <Link to="/help" className="group flex items-center rounded-xl px-4 py-3 text-gray-400 transition-all duration-200 hover:bg-gray-50 dark:text-card/60 dark:hover:bg-white/5">
            <span className="flex w-6 justify-center text-gray-300 dark:text-white/20">
              <i className="fa-solid fa-circle-question text-sm" />
            </span>
            <span className="ms-3 text-sm font-medium">المساعدة</span>
          </Link>
        </div>
      </div>
    </aside>
  )
}

function DashboardHeader({ title, user }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const search = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/jobs?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-100 bg-white/80 px-4 py-4 backdrop-blur-md transition-all md:px-6 lg:px-10 dark:border-border-dark dark:bg-surface-dark/90">
      <div className="flex shrink-0 flex-col">
        <h1 className="text-[15px] leading-tight font-bold text-primaryHeading lg:text-primary dark:text-button">{title}</h1>
        <p className="mt-0.5 hidden text-[10px] font-medium text-gray-400 xl:block dark:text-card/50">تحديث معلوماتك سيمنحك الوصول لمحتوى أكثر صلة</p>
      </div>

      <form onSubmit={search} role="search" className="relative mx-2 hidden max-w-[120px] flex-1 sm:mx-4 sm:max-w-[250px] md:block md:max-w-[350px] lg:max-w-[400px]">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن وظيفة..."
          aria-label="ابحث عن وظيفة"
          className="block w-full rounded-xl border border-gray-100 bg-input p-2.5 pr-10 text-xs text-gray-700 focus:border-button focus:ring-2 focus:ring-button/10 dark:border-border-dark dark:bg-input-dark dark:text-card"
        />
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 dark:text-button/60">
          <i className="fa-solid fa-magnifying-glass text-[12px]" />
        </span>
      </form>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5">
        <ThemeToggle />
        <Link to="/dashboard/notifications" aria-label="الإشعارات" className="relative flex h-8 w-8 items-center justify-center text-gray-400 transition-all hover:text-button sm:h-10 sm:w-10 dark:text-card/60">
          <i className="fa-regular fa-bell text-lg sm:text-xl" />
          <span className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-red-600 text-[7px] font-bold text-white sm:text-[8px] dark:border-surface-dark">3</span>
        </Link>
        <Link to="/resume" className="group flex items-center gap-2">
          <span className="hidden flex-col lg:flex">
            <span className="text-xs font-bold text-primaryHeading transition-colors group-hover:text-button dark:text-card">{fullName(user)}</span>
            <span className="text-[9px] text-gray-400 dark:text-card/40">{user.email}</span>
          </span>
          <span className="hidden h-8 w-8 transform overflow-hidden rounded-xl border border-gray-100 shadow-sm transition-all group-hover:scale-105 sm:block sm:h-10 sm:w-10 dark:border-border-dark">
            <img src={user.avatar} alt={fullName(user)} className="h-full w-full object-cover" />
          </span>
        </Link>
      </div>
    </header>
  )
}

function DashboardLayout() {
  const [open, setOpen] = useState(() => window.matchMedia('(min-width: 640px)').matches)
  const [user, setUser] = useStoredState('khattwa-user', currentUser)
  const title = useMatches().at(-1)?.handle?.title ?? 'لوحة التحكم'

  return (
    <div className="flex min-h-screen font-primary">
      <title>{`${title} | خطوة`}</title>
      <Sidebar open={open} onToggle={() => setOpen(!open)} />
      <main className={`min-h-screen w-full bg-canvas transition-all duration-300 dark:bg-bg-dark ${open ? 'sm:mr-64' : ''}`}>
        <DashboardHeader title={title} user={user} />
        <Outlet context={{ user, setUser }} />
      </main>
      <ScrollRestoration />
    </div>
  )
}

export default DashboardLayout
