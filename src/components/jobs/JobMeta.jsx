export function VerifiedBadge({ verified }) {
  if (!verified) return null

  return (
    <span title="شركة موثّقة" className="inline-flex items-center gap-1 rounded-full border border-button/20 bg-card px-2 py-0.5 text-[10px] font-bold text-primaryHeading dark:bg-card-dark dark:text-button">
      <i className="fa-solid fa-circle-check text-button-title dark:text-button" />
      موثّق
    </span>
  )
}

const primaryTags = new Set(['دوام كامل', 'دوام جزئي', 'عقد'])

export function JobTag({ tag }) {
  return (
    <span
      className={`rounded-md px-2 py-1 text-xs font-bold ${
        primaryTags.has(tag) ? 'bg-button text-white dark:text-button-text-dark' : 'border border-button/10 bg-card text-primaryHeading dark:border-button/30 dark:bg-card-dark dark:text-button'
      }`}
    >
      {tag}
    </span>
  )
}

export function MetaItem({ icon, children, className = '' }) {
  return (
    <span className={`flex min-w-0 items-center gap-2 text-sm text-text-muted dark:text-text-muted-dark ${className}`}>
      <i className={`fa-solid ${icon} shrink-0 text-gray-500`} />
      {children}
    </span>
  )
}
