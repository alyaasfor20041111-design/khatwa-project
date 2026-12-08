const arrow = 'group cursor-pointer rounded-xl border border-card bg-surface p-3 shadow-sm transition-all duration-300 hover:bg-button disabled:cursor-not-allowed disabled:opacity-40 dark:border-border-dark dark:bg-surface-dark'

function Pagination({ page, pages, onChange }) {
  if (pages < 2) return null

  return (
    <nav className="mt-16 flex items-center justify-center gap-3" aria-label="الصفحات">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="السابق" className={arrow}>
        <i className="fa-solid fa-chevron-right text-button transition-colors group-hover:text-white" />
      </button>
      <div className="flex gap-2">
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-current={n === page ? 'page' : undefined}
            className={`h-10 w-10 cursor-pointer rounded-xl font-bold transition-all ${
              n === page ? 'bg-button text-white shadow-lg' : 'border border-card bg-surface text-text-muted hover:border-button dark:border-border-dark dark:bg-surface-dark'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => onChange(page + 1)} disabled={page === pages} aria-label="التالي" className={arrow}>
        <i className="fa-solid fa-chevron-left text-button transition-colors group-hover:text-white" />
      </button>
    </nav>
  )
}

export default Pagination
