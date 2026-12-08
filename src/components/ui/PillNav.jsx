import { useScrollSpy } from '../../hooks/useScrollSpy'

function PillNav({ items }) {
  const active = useScrollSpy(items.map((item) => item.id), 220)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className="sticky top-20 z-50 mb-12 flex w-full justify-center px-2 md:top-28 md:mb-20 md:px-4">
      <div className="no-scrollbar max-w-full overflow-x-auto rounded-full border border-card bg-surface/80 shadow-lg shadow-black/5 backdrop-blur-md transition-all duration-500 dark:border-border-dark dark:bg-surface-dark/80">
        <div className="flex min-w-max items-center justify-start gap-1.5 p-1.5 whitespace-nowrap md:justify-center md:gap-3 md:p-2">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-current={active === item.id}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[12px] font-bold transition-all duration-300 md:px-8 md:py-2.5 md:text-sm ${
                active === item.id
                  ? 'bg-button text-white shadow-md shadow-button/20 hover:scale-105 active:scale-95'
                  : 'text-primaryHeading hover:bg-button/10 hover:text-button dark:text-text-muted-dark dark:hover:bg-button/20'
              }`}
            >
              <i className={`fa-solid ${item.icon} text-[14px] md:text-base`} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default PillNav
