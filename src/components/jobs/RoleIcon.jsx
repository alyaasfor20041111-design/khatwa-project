import { roleIcons } from '../../data/roleIcons'

function RoleIcon({ role, className = 'h-12 w-12' }) {
  const paths = roleIcons[role] ?? roleIcons.default

  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center rounded-2xl border border-card bg-input text-button-title dark:border-border-dark dark:bg-input-dark dark:text-button ${className}`}>
      <svg className="h-full w-full p-2.5 md:p-3" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        {paths.map((d) => (
          <path key={d} strokeLinecap="round" strokeLinejoin="round" d={d} />
        ))}
      </svg>
    </span>
  )
}

export default RoleIcon
