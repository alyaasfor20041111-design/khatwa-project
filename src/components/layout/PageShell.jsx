function PageShell({ title, width = 'max-w-7xl', className = '', children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-input px-4 py-8 font-primary transition-colors duration-500 selection:bg-button/30 sm:px-6 md:py-16 lg:px-8 dark:bg-bg-dark">
      <title>{`${title} | خطوة`}</title>
      <div className={`relative z-10 mx-auto w-full ${width} ${className}`}>{children}</div>
    </div>
  )
}

export default PageShell
