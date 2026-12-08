import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainLinks, supportLinks } from '../../data/navigation'

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg p-3 font-bold transition-all ${
    isActive ? 'bg-button/10 text-button' : 'text-primaryHeading hover:bg-input dark:text-white/80 dark:hover:bg-white/5'
  }`

function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[110] bg-black/50 backdrop-blur-sm transition-all duration-300 ${open ? '' : 'pointer-events-none opacity-0'}`}
      />

      <aside
        aria-hidden={!open}
        inert={!open}
        className={`fixed top-0 right-0 z-[120] h-full w-[280px] border-l border-border bg-white shadow-2xl transition-transform duration-300 ease-in-out dark:border-white/5 dark:bg-night ${
          open ? '' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col p-6">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-bold text-primaryHeading dark:text-button">القائمة</span>
            <button type="button" onClick={onClose} aria-label="إغلاق القائمة" className="cursor-pointer text-text-muted transition-colors hover:text-red-500 dark:text-white/60">
              <i className="fa-solid fa-xmark text-2xl" />
            </button>
          </div>

          <ul className="mb-auto flex max-h-[calc(100vh-150px)] flex-col gap-2 overflow-y-auto pr-1">
            {[...mainLinks, ...supportLinks].map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end onClick={onClose} className={linkClass}>
                  <i className={`fa-solid ${link.icon}`} />
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 border-t border-border pt-6 dark:border-white/10">
            <Link to="/login" onClick={onClose} className="w-full rounded-xl border border-border py-3 text-center font-bold text-primaryHeading dark:border-white/10 dark:text-white">
              تسجيل الدخول
            </Link>
            <Link to="/signup" onClick={onClose} className="w-full rounded-xl bg-button py-3 text-center font-bold text-button-text-dark">
              إنشاء حساب
            </Link>
          </div>
        </div>
      </aside>
    </>
  )
}

export default MobileMenu
