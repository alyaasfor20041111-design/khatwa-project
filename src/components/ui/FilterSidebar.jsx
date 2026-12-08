export function FilterGroup({ title, open, children }) {
  return (
    <details open={open} className="group rounded-2xl border border-card bg-surface p-5 transition-all duration-300 dark:border-border-dark dark:bg-surface-dark">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-primaryHeading select-none dark:text-dark-heading">
        <span>{title}</span>
        <i className="fa-solid fa-chevron-down text-xs transition-transform duration-300 group-open:rotate-180 dark:text-button" />
      </summary>
      <div className="mt-4 space-y-3 border-t border-input pt-4 text-sm font-medium text-text-muted dark:border-border-dark dark:text-text-muted-dark">{children}</div>
    </details>
  )
}

function FilterSidebar({ title, clearLabel, chipsLabel, groups, values, onChange, onClear, chips, children }) {
  const toggle = (key, value) => {
    const list = values[key]
    onChange({ ...values, [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] })
  }

  return (
    <aside className="flex w-full flex-col gap-5 lg:sticky lg:top-32">
      <div className="space-y-4 rounded-2xl border border-card bg-surface p-5 shadow-sm transition-all duration-500 dark:border-border-dark dark:bg-surface-dark">
        <div className="flex items-center justify-between border-b border-input pb-3 dark:border-border-dark">
          <p className="text-sm font-black text-primaryHeading dark:text-dark-heading">{title}</p>
          <button type="button" onClick={onClear} className="cursor-pointer text-xs font-bold text-button-hover transition-all hover:underline dark:text-button">
            {clearLabel}
          </button>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold text-text-muted dark:text-text-muted-dark">{chipsLabel}</p>
          <div className="flex min-h-6 flex-wrap gap-2">
            {chips.length ? (
              chips.map((chip) => (
                <button key={chip.label} type="button" onClick={chip.remove} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-button/10 px-3 py-1 text-xs font-bold text-button-hover dark:text-button">
                  {chip.label}
                  <i className="fa-solid fa-xmark text-[10px]" />
                </button>
              ))
            ) : (
              <span className="text-xs text-text-muted dark:text-text-muted-dark">لا يوجد</span>
            )}
          </div>
        </div>
      </div>

      {groups.map((g) => (
        <FilterGroup key={g.key} title={g.title} open={g.open}>
          {g.options.map((option) => (
            <label key={option.value} className="group/item flex cursor-pointer items-center gap-3">
              {g.type === 'radio' ? (
                <input type="radio" name={g.key} checked={values[g.key] === option.value} onChange={() => onChange({ ...values, [g.key]: option.value })} className="h-4 w-4 accent-button" />
              ) : (
                <input type="checkbox" checked={values[g.key].includes(option.value)} onChange={() => toggle(g.key, option.value)} className="h-4 w-4 rounded accent-button" />
              )}
              <span className="transition-colors group-hover/item:text-primaryHeading dark:group-hover/item:text-dark-heading">{option.label}</span>
            </label>
          ))}
        </FilterGroup>
      ))}

      {children}
    </aside>
  )
}

export default FilterSidebar
