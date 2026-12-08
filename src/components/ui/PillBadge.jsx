import PingDot from './PingDot'

function PillBadge({ children, className = 'bg-card' }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full border border-button/20 px-4 py-1.5 text-xs font-bold text-primaryHeading md:text-sm dark:border-button/40 dark:bg-card-dark dark:text-button ${className}`}>
      <PingDot />
      {children}
    </div>
  )
}

export default PillBadge
