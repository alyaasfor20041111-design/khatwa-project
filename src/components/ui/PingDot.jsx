function PingDot({ size = 'h-2 w-2' }) {
  return (
    <span className={`relative flex ${size}`}>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-button opacity-75" />
      <span className={`relative inline-flex rounded-full bg-button ${size}`} />
    </span>
  )
}

export default PingDot
