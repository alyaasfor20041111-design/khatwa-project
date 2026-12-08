import { useState } from 'react'
import { filterGroups } from '../../data/jobFilters'

const group = 'group rounded-2xl border border-card bg-surface p-5 transition-all duration-300 dark:border-border-dark dark:bg-surface-dark'
const summary = 'flex cursor-pointer list-none items-center justify-between text-sm font-bold text-primaryHeading select-none dark:text-dark-heading'
const body = 'mt-4 space-y-3 border-t border-input pt-4 text-sm font-medium text-text-muted dark:border-border-dark dark:text-text-muted-dark'
const field = 'w-full rounded-xl border border-card bg-white px-3 py-2 text-xs text-primaryHeading outline-none placeholder:text-text-muted focus:border-button focus:ring-button md:text-sm dark:border-border-dark dark:bg-input-dark dark:text-dark-heading'

function FilterGroup({ title, open, children }) {
  return (
    <details open={open} className={group}>
      <summary className={summary}>
        <span>{title}</span>
        <i className="fa-solid fa-chevron-down text-xs transition-transform duration-300 group-open:rotate-180 dark:text-button" />
      </summary>
      <div className={body}>{children}</div>
    </details>
  )
}

function FiltersPanel({ filters, onChange, onSalary, onClear, chips }) {
  const [range, setRange] = useState({ min: '', max: '' })

  const toggle = (key, value) => {
    const list = filters[key]
    onChange({ ...filters, [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] })
  }

  const applySalary = () => onSalary({ min: range.min === '' ? null : Number(range.min), max: range.max === '' ? null : Number(range.max) })

  const clear = () => {
    setRange({ min: '', max: '' })
    onClear()
  }

  return (
    <aside className="flex w-full flex-col gap-5 lg:sticky lg:top-32">
      <div className="space-y-4 rounded-2xl border border-card bg-surface p-5 shadow-sm transition-all duration-500 dark:border-border-dark dark:bg-surface-dark">
        <div className="flex items-center justify-between border-b border-input pb-3 dark:border-border-dark">
          <p className="text-sm font-black text-primaryHeading dark:text-dark-heading">تصفية الوظائف</p>
          <button type="button" onClick={clear} className="cursor-pointer text-xs font-bold text-button-hover transition-all hover:underline dark:text-button">
            مسح الكل
          </button>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold text-text-muted dark:text-text-muted-dark">الفلاتر المطبقة حالياً</p>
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

      {filterGroups.map((g) => (
        <FilterGroup key={g.key} title={g.title} open={g.open}>
          {g.options.map((option) => (
            <label key={option.value} className="group/item flex cursor-pointer items-center gap-3">
              {g.type === 'checkbox' ? (
                <input type="checkbox" checked={filters[g.key].includes(option.value)} onChange={() => toggle(g.key, option.value)} className="h-4 w-4 rounded accent-button" />
              ) : (
                <input type="radio" name={g.key} checked={filters[g.key] === option.value} onChange={() => onChange({ ...filters, [g.key]: option.value })} className="h-4 w-4 accent-button" />
              )}
              <span className="transition-colors group-hover/item:text-primaryHeading dark:group-hover/item:text-dark-heading">{option.label}</span>
            </label>
          ))}
        </FilterGroup>
      ))}

      <FilterGroup title="الراتب (شهرياً)">
        <div className="grid grid-cols-2 gap-2">
          <input type="number" min="0" placeholder="الحد الأدنى" aria-label="الحد الأدنى" value={range.min} onChange={(e) => setRange({ ...range, min: e.target.value })} className={field} />
          <input type="number" min="0" placeholder="الحد الأعلى" aria-label="الحد الأعلى" value={range.max} onChange={(e) => setRange({ ...range, max: e.target.value })} className={field} />
        </div>
        <button type="button" onClick={applySalary} className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-primaryHeading px-4 py-2 text-xs font-bold text-white shadow-md transition-all hover:scale-[1.02] active:scale-95 md:text-sm dark:bg-button dark:text-button-text-dark">
          تطبيق النطاق
        </button>
      </FilterGroup>
    </aside>
  )
}

export default FiltersPanel
