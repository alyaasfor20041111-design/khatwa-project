import { Link } from 'react-router-dom'
import CompanyLogo from '../ui/CompanyLogo'
import { companyStats } from '../../utils/companies'

function Rating({ value }) {
  return (
    <span dir="ltr" className="shrink-0 rounded-lg bg-amber-50 px-2.5 py-1.5 text-sm font-bold text-amber-700 tabular-nums ring-1 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20">
      <span className="text-amber-500" aria-hidden="true">★</span> {value.toFixed(1)}
    </span>
  )
}

function CompanyCard({ company }) {
  const stats = companyStats(company)
  const figures = [
    [stats.jobs, 'وظيفة تقريبًا'],
    [stats.reviews, 'ألف مراجعة'],
    [stats.salaries, 'ألف راتب'],
  ]

  return (
    <Link
      to={`/companies/${company.id}`}
      className="group flex items-stretch gap-3 rounded-2xl border border-card bg-surface p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition duration-300 hover:border-button/45 hover:shadow-md sm:gap-4 sm:p-5 dark:border-border-dark dark:bg-surface-dark dark:shadow-none dark:hover:border-button/60"
    >
      <div className="shrink-0 self-start pt-0.5">
        <CompanyLogo id={company.id} />
      </div>

      <div className="flex w-0 min-w-0 flex-1 flex-col items-stretch">
        <h3 className="line-clamp-2 text-lg leading-snug font-bold text-primaryHeading transition group-hover:text-button-title dark:text-dark-heading">{company.name}</h3>
        <p className="mt-1 text-xs font-medium text-text-muted dark:text-text-muted-dark">{company.country}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Rating value={company.rating} />
          <span className="inline-flex max-w-full items-center truncate rounded-full border border-card bg-input px-2.5 py-0.5 text-xs font-semibold text-text-muted dark:border-border-dark dark:bg-input-dark/60 dark:text-text-muted-dark">{company.workplace}</span>
        </div>
        <p className="mt-2 line-clamp-2 w-full text-sm leading-7 text-pretty text-text-muted dark:text-text-muted-dark">{company.description}</p>
        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-input pt-3 text-[11px] text-text-muted sm:gap-x-6 sm:text-xs dark:border-border-dark/60 dark:text-text-muted-dark">
            {figures.map(([value, label]) => (
              <span key={label} className="inline-flex items-baseline gap-1">
                <span dir="ltr" className="font-bold text-primaryHeading tabular-nums dark:text-dark-heading">
                  {value}
                </span>
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border border-card bg-input text-text-muted transition duration-300 group-hover:border-button/35 group-hover:text-button-title dark:border-border-dark dark:bg-input-dark/40 dark:text-text-muted-dark">
        <i className="fa-solid fa-chevron-left" />
      </span>
    </Link>
  )
}

export default CompanyCard
