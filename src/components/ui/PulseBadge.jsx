import PingDot from './PingDot'

function PulseBadge({ children, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 border border-button/20 bg-button/10 text-xs font-black tracking-widest text-button uppercase ${className}`}>
      <PingDot size="h-3 w-3" />
      {children}
    </div>
  )
}

export default PulseBadge
