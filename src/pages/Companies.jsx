import { useState } from 'react'
import PageShell from '../components/layout/PageShell'
import PageHero from '../components/ui/PageHero'
import PillTabs from '../components/ui/PillTabs'
import Pagination from '../components/ui/Pagination'
import SearchWithLocation from '../components/ui/SearchWithLocation'
import FilterSidebar from '../components/ui/FilterSidebar'
import CompanyCard from '../components/companies/CompanyCard'
import { companies } from '../data/companies'
import { companyFilterGroups, companySorts, countries, emptyCompanyFilters } from '../data/companyFilters'
import { filterCompanies } from '../utils/companies'
import { activeChips } from '../utils/filters'

const perPage = 4

function Companies() {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const [filters, setFilters] = useState(emptyCompanyFilters)
  const [sort, setSort] = useState('popular')
  const [page, setPage] = useState(1)

  const results = filterCompanies(companies, { query, country, filters, sort })
  const pages = Math.ceil(results.length / perPage)
  const current = Math.min(page, pages || 1)
  const visible = results.slice((current - 1) * perPage, current * perPage)

  const update = (setter) => (value) => {
    setter(value)
    setPage(1)
  }

  const reset = () => {
    setQuery('')
    setCountry('')
    setFilters(emptyCompanyFilters)
    setSort('popular')
    setPage(1)
  }

  return (
    <PageShell title="الشركات" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <PageHero badge="استكشف بيئة العمل والتقييمات" title="اكتشف شركات تلائمك على" highlight="منصة خطوة">
        <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed font-medium text-text-muted md:text-base dark:text-text-muted-dark">
          تصفّح ملفات الشركات الحقيقية، التقييمات الموثقة، ومزايا بيئة العمل الشفافة قبل أن تتقدّم لخطوتك القادمة.
        </p>
        <SearchWithLocation
          query={query}
          onQuery={update(setQuery)}
          location={country}
          onLocation={update(setCountry)}
          placeholder="اسم الشركة أو مجال العمل..."
          allLabel="كل الدول العربية"
          options={countries}
        />
        <PillTabs options={companySorts} value={sort} onChange={update(setSort)} />
      </PageHero>

      <div className="flex flex-col items-start gap-6 md:gap-8 lg:grid lg:grid-cols-[280px_1fr]">
        <FilterSidebar
          title="تصفية النتائج"
          clearLabel="إعادة تعيين"
          chipsLabel="الفلاتر النشطة حالياً"
          groups={companyFilterGroups}
          values={filters}
          onChange={update(setFilters)}
          onClear={reset}
          chips={activeChips(companyFilterGroups, filters, update(setFilters))}
        />

        <section id="companies-list" className="w-full min-w-0 scroll-mt-32 space-y-6">
          {visible.length ? (
            <div key={`${current}-${results.length}-${sort}`} className="grid animate-fade-in grid-cols-1 gap-4 md:grid-cols-2">
              {visible.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-card bg-surface p-8 text-center text-sm font-bold text-text-muted dark:border-border-dark dark:bg-surface-dark dark:text-text-muted-dark">
              لا توجد شركات مطابقة. جرّب تعديل البحث أو الفلاتر.
            </p>
          )}
          <Pagination
            page={current}
            pages={pages}
            onChange={(n) => {
              setPage(n)
              document.getElementById('companies-list')?.scrollIntoView({ behavior: 'smooth' })
            }}
          />
        </section>
      </div>
    </PageShell>
  )
}

export default Companies
