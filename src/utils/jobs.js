const anyOf = (selected, values) => !selected.length || selected.some((v) => values.includes(v))
const within = (limit, value) => limit === 'any' || value <= Number(limit)

export function filterJobs(jobs, { query, location, filters, salary }) {
  const q = query.trim().toLowerCase()

  return jobs.filter(
    (job) =>
      (!q || `${job.title} ${job.company} ${job.location}`.toLowerCase().includes(q)) &&
      (!location || job.location.includes(location)) &&
      anyOf(filters.languages, job.languages) &&
      anyOf(filters.education, job.education) &&
      anyOf(filters.jobType, job.tags) &&
      anyOf(filters.workMode, job.tags) &&
      within(filters.posted, job.postedDays) &&
      within(filters.distance, job.distanceKm) &&
      (salary.min == null || job.salaryValue >= salary.min) &&
      (salary.max == null || job.salaryValue <= salary.max),
  )
}

const sorters = {
  recent: (a, b) => a.postedDays - b.postedDays,
  salary: (a, b) => b.salaryValue - a.salaryValue,
  title: (a, b) => a.title.localeCompare(b.title, 'ar'),
}

export const sortJobs = (jobs, key) => [...jobs].sort(sorters[key])

export function truncate(text, max) {
  const t = text.trim()
  return t.length <= max ? t : `${t.slice(0, max).trim()}…`
}
