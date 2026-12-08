function PulseBadge({ children, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 border border-button/20 bg-button/10 text-xs font-black tracking-widest text-button uppercase ${className}`}>
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-button opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-button" />
      </span>
      {children}
    </div>
  )
}

export default PulseBadge
