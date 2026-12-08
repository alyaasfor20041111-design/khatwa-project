import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import PageHero from '../components/ui/PageHero'
import Pagination from '../components/ui/Pagination'
import JobListCard from '../components/jobs/JobListCard'
import FiltersPanel from './jobs/FiltersPanel'
import { jobListings } from '../data/jobListings'
import { emptyFilters, filterGroups, locations, sortOptions } from '../data/jobFilters'
import { filterJobs, sortJobs } from '../utils/jobs'

const perPage = 6
const noSalary = { min: null, max: null }
const cell = 'flex min-h-14 items-center gap-3 border-b border-card px-5 focus-within:bg-input/10 md:border-b-0 dark:border-border-dark dark:focus-within:bg-input-dark/20'
const control = 'w-full border-none bg-transparent py-4 text-sm text-primaryHeading outline-none focus:ring-0 md:text-base dark:text-dark-heading'

function Jobs() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [location, setLocation] = useState('')
  const [filters, setFilters] = useState(emptyFilters)
  const [salary, setSalary] = useState(noSalary)
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)

  const results = sortJobs(filterJobs(jobListings, { query, location, filters, salary }), sort)
  const pages = Math.ceil(results.length / perPage)
  const current = Math.min(page, pages || 1)
  const visible = results.slice((current - 1) * perPage, current * perPage)

  const update = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const clearAll = () => {
    setQuery('')
    setLocation('')
    setFilters(emptyFilters)
    setSalary(noSalary)
    setSort('recent')
    setPage(1)
  }

  const chips = filterGroups.flatMap((g) => {
    const selected = [].concat(filters[g.key]).filter((v) => v !== 'any')
    return selected.map((value) => ({
      label: g.options.find((o) => o.value === value).label,
      remove: () => update(setFilters)({ ...filters, [g.key]: g.type === 'radio' ? 'any' : filters[g.key].filter((v) => v !== value) }),
    }))
  })
  if (salary.min != null || salary.max != null) chips.push({ label: `الراتب ${salary.min ?? 0} - ${salary.max ?? '∞'}`, remove: () => update(setSalary)(noSalary) })

  const changePage = (n) => {
    setPage(n)
    document.getElementById('jobs-grid')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PageShell title="البحث عن وظيفة" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <PageHero badge="ابحث عن فرصتك المستقبلية" title="اكتشف أفضل الوظائف على" highlight="منصة خطوة">
        <form onSubmit={(e) => e.preventDefault()} role="search" className="mx-auto mt-8 w-full max-w-4xl">
          <div className="grid w-full grid-cols-1 items-stretch overflow-hidden rounded-[2rem] border border-card bg-white shadow-md transition-all duration-300 focus-within:border-button focus-within:ring-2 focus-within:ring-button md:grid-cols-[1fr_auto_1fr_auto] md:rounded-3xl dark:border-border-dark dark:bg-input-dark">
            <div className={cell}>
              <i className="fa-solid fa-magnifying-glass text-primaryHeading dark:text-button" />
              <input type="search" value={query} onChange={(e) => update(setQuery)(e.target.value)} placeholder="المسمى الوظيفي أو الكلمات المفتاحية..." aria-label="المسمى الوظيفي" className={`h-full placeholder:text-text-muted ${control}`} />
            </div>
            <div aria-hidden="true" className="hidden w-px shrink-0 self-center bg-card md:block md:h-8 dark:bg-border-dark" />
            <div className={cell}>
              <i className="fa-solid fa-location-dot text-primaryHeading dark:text-button" />
              <select value={location} onChange={(e) => update(setLocation)(e.target.value)} aria-label="الموقع" className={`cursor-pointer appearance-none ${control}`}>
                <option value="" className="dark:bg-input-dark">كل المواقع</option>
                {locations.map((city) => (
                  <option key={city} value={city} className="dark:bg-input-dark">
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 bg-primaryHeading px-10 text-base font-bold text-white shadow-lg transition-all md:w-auto md:rounded-e-2xl dark:bg-button dark:text-button-text-dark">
              <i className="fa-solid fa-magnifying-glass text-sm" />
              <span>بحث</span>
            </button>
          </div>
        </form>
      </PageHero>

      <div className="flex flex-col gap-4 pb-2 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <h2 className="text-2xl font-black text-primaryHeading md:text-3xl dark:text-dark-heading">
          نتائج الوظائف المتاحة <span className="text-base text-text-muted">({results.length})</span>
        </h2>
        <label className="inline-flex items-center overflow-hidden rounded-xl border border-card bg-white shadow-sm transition-all focus-within:ring-2 focus-within:ring-button dark:border-border-dark dark:bg-input-dark">
          <span className="border-e border-card bg-input px-4 py-2.5 text-xs font-bold text-primaryHeading md:text-sm dark:border-border-dark dark:bg-card-dark dark:text-button">ترتيب حسب</span>
          <select value={sort} onChange={(e) => update(setSort)(e.target.value)} className="min-w-[10rem] cursor-pointer appearance-none border-none bg-transparent px-4 py-2 text-xs font-bold text-primaryHeading outline-none focus:ring-0 md:text-sm dark:text-dark-heading">
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value} className="dark:bg-input-dark">
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-col items-start gap-6 md:gap-8 lg:grid lg:grid-cols-[280px_1fr]">
        <FiltersPanel filters={filters} onChange={update(setFilters)} onSalary={update(setSalary)} onClear={clearAll} chips={chips} />

        <section className="w-full min-w-0 scroll-mt-32 space-y-6" id="jobs-grid">
          {visible.length ? (
            <div key={`${current}-${results.length}`} className="grid animate-fade-in grid-cols-1 gap-4 md:grid-cols-2">
              {visible.map((job) => (
                <JobListCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-card bg-surface p-8 text-center text-sm font-bold text-text-muted dark:border-border-dark dark:bg-surface-dark dark:text-text-muted-dark">
              لا توجد وظائف مطابقة. جرّب تعديل الفلاتر أو البحث.
            </p>
          )}
          <Pagination page={current} pages={pages} onChange={changePage} />
        </section>
      </div>
    </PageShell>
  )
}

export default Jobs
