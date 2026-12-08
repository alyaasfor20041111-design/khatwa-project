import { Link } from 'react-router-dom'
import RoleIcon from './RoleIcon'
import { VerifiedBadge } from './JobMeta'

function SimilarJobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="block rounded-2xl border border-card bg-white p-4 transition-all duration-300 hover:scale-[1.01] hover:border-button-hover hover:shadow-md dark:border-border-dark dark:bg-input-dark dark:hover:border-button">
      <div className="flex items-start gap-3">
        <RoleIcon role={job.roleIcon} className="h-10 w-10" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="truncate text-xs text-text-muted dark:text-text-muted-dark">{job.company}</p>
            <VerifiedBadge verified={job.companyVerified} />
          </div>
          <h3 className="mt-0.5 truncate text-sm font-black text-primaryHeading dark:text-dark-heading">{job.title}</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-button px-2 py-0.5 font-bold text-white dark:text-button-text-dark">{job.tags[0]}</span>
            <span className="flex min-w-0 items-center gap-1 text-text-muted dark:text-text-muted-dark">
              <i className="fa-solid fa-location-dot text-gray-500" />
              <span className="truncate">{job.location}</span>
            </span>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-sm font-black text-button-hover dark:text-button">
            <i className="fa-solid fa-sack-dollar text-gray-500" />
            <span>{job.salary}</span>
          </p>
        </div>
      </div>
    </Link>
  )
}

export default SimilarJobCard
