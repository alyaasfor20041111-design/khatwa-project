import { Link } from 'react-router-dom'
import JobCard from '../../components/cards/JobCard'
import PulseBadge from '../../components/ui/PulseBadge'

function JobsShowcase({ badge, title, highlight, text, jobs, cta }) {
  return (
    <section className="space-y-16 py-20">
      <div className="space-y-4 text-center">
        <PulseBadge className="rounded-full px-6 py-2">{badge}</PulseBadge>
        <h2 className="text-4xl leading-tight font-black text-primaryHeading md:text-6xl dark:text-white">
          {title} <span className="text-button">{highlight}</span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg font-medium text-text-muted dark:text-gray-400">{text}</p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      <div className="pt-10 text-center">
        <Link to="/jobs" className="group relative inline-block overflow-hidden rounded-[2.5rem] bg-primaryHeading px-12 py-5 font-black text-white dark:bg-white dark:text-primaryHeading">
          <span className="relative z-10">{cta}</span>
          <span className="absolute inset-0 translate-y-full bg-button transition-transform duration-500 group-hover:translate-y-0" />
        </Link>
      </div>
    </section>
  )
}

export default JobsShowcase
