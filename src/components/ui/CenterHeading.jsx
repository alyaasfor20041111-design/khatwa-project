function CenterHeading({ as: Tag = 'h2', title, subtitle, line, className = 'mb-12 space-y-3' }) {
  return (
    <div className={`text-center ${className}`}>
      <Tag className="text-3xl leading-tight font-black text-primaryHeading md:text-5xl dark:text-dark-heading">{title}</Tag>
      {subtitle && <p className="mx-auto max-w-2xl px-4 text-base font-medium text-text-muted opacity-80 md:text-xl dark:text-text-muted-dark">{subtitle}</p>}
      {line && <div className="mx-auto h-1.5 w-24 rounded-full bg-button" />}
    </div>
  )
}

export default CenterHeading
