import { Link } from 'react-router-dom'
import RoleIcon from './RoleIcon'
import { JobTag, MetaItem, VerifiedBadge } from './JobMeta'

function JobListCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="group block rounded-2xl border border-card bg-white p-5 transition-all duration-300 hover:scale-[1.01] hover:shadow-lg dark:border-border-dark dark:bg-input-dark">
      <div className="flex items-start gap-4">
        <RoleIcon role={job.roleIcon} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="text-sm text-text-muted dark:text-text-muted-dark">{job.company}</p>
                <VerifiedBadge verified={job.companyVerified} />
              </div>
              <h3 className="mt-1 text-lg leading-snug font-black text-primaryHeading transition group-hover:text-button-hover dark:text-dark-heading dark:group-hover:text-button">{job.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2 sm:shrink-0">
              {job.tags.map((tag) => (
                <JobTag key={tag} tag={tag} />
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-input pt-3 dark:border-border-dark">
            <MetaItem icon="fa-location-dot">
              <span className="truncate">{job.location}</span>
            </MetaItem>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:justify-between">
              <MetaItem icon="fa-sack-dollar">
                <span className="truncate font-black text-button-hover dark:text-button">{job.salary}</span>
              </MetaItem>
              <MetaItem icon="fa-clock" className="shrink-0">
                {job.posted}
              </MetaItem>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default JobListCard
