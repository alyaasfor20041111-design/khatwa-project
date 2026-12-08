import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import PageHero from '../components/ui/PageHero'
import Pagination from '../components/ui/Pagination'
import JobListCard from '../components/jobs/JobListCard'
import SearchWithLocation from '../components/ui/SearchWithLocation'
import FilterSidebar, { FilterGroup } from '../components/ui/FilterSidebar'
import { getAllJobs } from '../utils/publishedJobs'
import { emptyFilters, filterGroups, locations, sortOptions } from '../data/jobFilters'
import { filterJobs, sortJobs } from '../utils/jobs'
import { activeChips } from '../utils/filters'

const perPage = 6
const noSalary = { min: null, max: null }
const field = 'w-full rounded-xl border border-card bg-white px-3 py-2 text-xs text-primaryHeading outline-none placeholder:text-text-muted focus:border-button focus:ring-button md:text-sm dark:border-border-dark dark:bg-input-dark dark:text-dark-heading'

function Jobs() {
  const [params] = useSearchParams()
  const [jobs] = useState(getAllJobs)
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [location, setLocation] = useState('')
  const [filters, setFilters] = useState(emptyFilters)
  const [salary, setSalary] = useState(noSalary)
  const [range, setRange] = useState({ min: '', max: '' })
  const [sort, setSort] = useState('recent')
  const [page, setPage] = useState(1)

  const results = sortJobs(filterJobs(jobs, { query, location, filters, salary }), sort)
  const pages = Math.ceil(results.length / perPage)
  const current = Math.min(page, pages || 1)
  const visible = results.slice((current - 1) * perPage, current * perPage)

  const update = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const applySalary = () => update(setSalary)({ min: range.min === '' ? null : Number(range.min), max: range.max === '' ? null : Number(range.max) })

  const clearAll = () => {
    setRange({ min: '', max: '' })
    setQuery('')
    setLocation('')
    setFilters(emptyFilters)
    setSalary(noSalary)
    setSort('recent')
    setPage(1)
  }

  const chips = activeChips(filterGroups, filters, update(setFilters))
  const clearSalary = () => {
    setRange({ min: '', max: '' })
    update(setSalary)(noSalary)
  }
  if (salary.min != null || salary.max != null) chips.push({ label: `الراتب ${salary.min ?? 0} - ${salary.max ?? '∞'}`, remove: clearSalary })

  const changePage = (n) => {
    setPage(n)
    document.getElementById('jobs-grid')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <PageShell title="البحث عن وظيفة" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <PageHero badge="ابحث عن فرصتك المستقبلية" title="اكتشف أفضل الوظائف على" highlight="منصة خطوة">
        <SearchWithLocation
          query={query}
          onQuery={update(setQuery)}
          location={location}
          onLocation={update(setLocation)}
          placeholder="المسمى الوظيفي أو الكلمات المفتاحية..."
          allLabel="كل المواقع"
          options={locations}
        />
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
        <FilterSidebar
          title="تصفية الوظائف"
          clearLabel="مسح الكل"
          chipsLabel="الفلاتر المطبقة حالياً"
          groups={filterGroups}
          values={filters}
          onChange={update(setFilters)}
          onClear={clearAll}
          chips={chips}
        >
          <FilterGroup title="الراتب (شهرياً)">
            <div className="grid grid-cols-2 gap-2">
              <input type="number" min="0" placeholder="الحد الأدنى" aria-label="الحد الأدنى" value={range.min} onChange={(e) => setRange({ ...range, min: e.target.value })} className={field} />
              <input type="number" min="0" placeholder="الحد الأعلى" aria-label="الحد الأعلى" value={range.max} onChange={(e) => setRange({ ...range, max: e.target.value })} className={field} />
            </div>
            <button type="button" onClick={applySalary} className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-primaryHeading px-4 py-2 text-xs font-bold text-white shadow-md transition-all hover:scale-[1.02] active:scale-95 md:text-sm dark:bg-button dark:text-button-text-dark">
              تطبيق النطاق
            </button>
          </FilterGroup>
        </FilterSidebar>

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
