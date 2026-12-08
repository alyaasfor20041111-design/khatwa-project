import { Link } from 'react-router-dom'
import { accents } from '../../data/accents'

function JobCard({ job, detail = 'hours', detailIcon = 'fa-regular fa-clock' }) {
  return (
    <article className="group relative overflow-hidden rounded-[3.5rem] border border-gray-100 bg-white p-8 transition-all duration-500 hover:scale-105 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] dark:border-white/5 dark:bg-card-dark">
      <div className="absolute top-6 left-6 z-20 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <span className={`rounded-xl px-4 py-2 text-xs font-black text-white shadow-lg ${accents[job.accent].badge}`}>{job.badge}</span>
      </div>

      <div className="relative z-10">
        <div className="mb-8 flex items-center gap-5">
          <div className="h-20 w-20 overflow-hidden rounded-[2rem] ring-4 ring-gray-50 transition-all group-hover:ring-button/20 dark:ring-white/5">
            <img src={job.logo} alt={job.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
          <div>
            <h3 className="mb-1 text-2xl font-black text-primaryHeading transition-colors group-hover:text-button dark:text-white">{job.title}</h3>
            <p className="text-sm font-bold tracking-wide text-text-muted dark:text-button">{job.subtitle}</p>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2 text-sm font-bold">
          {job.tags.map((tag, i) => (
            <span
              key={tag}
              className={`rounded-2xl px-5 py-2 ${i ? 'bg-gray-50 text-text-muted dark:bg-white/5 dark:text-gray-300' : 'border border-button/10 bg-button/5 text-button transition-colors group-hover:bg-button group-hover:text-white'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-8 grid grid-cols-2 gap-4 border-y border-gray-100 py-6 text-sm font-bold text-text-muted dark:border-white/5 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-location-dot text-button" />
            {job.location}
          </div>
          <div className="flex items-center gap-2">
            <i className={`${detailIcon} text-button`} />
            {job[detail]}
          </div>
        </div>

        <Link
          to={`/jobs/${job.id}`}
          className="group/btn flex w-full items-center justify-center gap-3 rounded-3xl bg-gray-50 py-5 font-black text-primaryHeading transition-all duration-500 hover:bg-button hover:text-white dark:bg-white/5 dark:text-white"
        >
          تقديم الطلب
          <i className="fa-solid fa-arrow-left-long transition-transform group-hover/btn:-translate-x-2" />
        </Link>
      </div>
    </article>
  )
}

export default JobCard
