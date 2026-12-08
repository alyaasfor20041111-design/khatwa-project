import { matchesAny } from './filters'

const sorters = {
  popular: (a, b) => b.popularity - a.popularity || b.views - a.views,
  views: (a, b) => b.views - a.views,
  top: (a, b) => b.rating - a.rating || b.popularity - a.popularity,
  success: (a, b) => b.hireSuccess - a.hireSuccess,
}

export function filterCompanies(companies, { query, country, filters, sort }) {
  const q = query.trim().toLowerCase()

  return companies
    .filter(
      (c) =>
        (!q || `${c.name} ${c.description}`.toLowerCase().includes(q)) &&
        (!country || c.country === country) &&
        matchesAny(filters.workplace, c.workplace) &&
        matchesAny(filters.gender, c.gender) &&
        matchesAny(filters.size, c.size),
    )
    .sort(sorters[sort])
}

export const companyStats = (c) => ({
  jobs: Math.max(4, Math.round(c.popularity / 3)),
  reviews: (c.views / 1000).toFixed(1),
  salaries: (c.hireSuccess * 0.38).toFixed(1),
})
