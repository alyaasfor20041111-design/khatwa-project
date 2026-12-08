import JobCard from '../../components/cards/JobCard'
import PulseBadge from '../../components/ui/PulseBadge'
import SlideLink from '../../components/ui/SlideLink'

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

      <SlideLink to="/jobs">{cta}</SlideLink>
    </section>
  )
}

export default JobsShowcase
