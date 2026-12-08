function WavyHighlight({ children, className = '', lineClassName = 'h-2 text-button/30', strokeWidth = 4 }) {
  return (
    <span className={`relative inline-block text-button ${className}`}>
      {children}
      <svg className={`absolute -bottom-2 left-0 w-full ${lineClassName}`} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth={strokeWidth} />
      </svg>
    </span>
  )
}

export default WavyHighlight
