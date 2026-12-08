import WavyHighlight from './WavyHighlight'

function PageHero({ badge, title, highlight, children }) {
  return (
    <header className="relative overflow-hidden rounded-[2.5rem] border border-card bg-surface p-8 shadow-xl transition-all duration-500 md:rounded-[4rem] md:p-20 dark:border-border-dark dark:bg-surface-dark">
      <div className="absolute top-0 left-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-button/10 blur-3xl dark:bg-button/5" />
      <div className="absolute right-0 bottom-0 h-48 w-48 translate-x-1/4 translate-y-1/4 rounded-full bg-primaryHeading/5 blur-2xl dark:bg-button/10" />

      <div className="relative z-10 space-y-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-button/20 bg-card px-4 py-1.5 text-xs font-bold text-primaryHeading md:text-sm dark:border-button/40 dark:bg-card-dark dark:text-button">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-button opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-button" />
          </span>
          {badge}
        </div>
        <h1 className="text-3xl leading-[1.15] font-black text-primaryHeading sm:text-5xl md:text-7xl dark:text-dark-heading">
          {title}
          <br />
          <WavyHighlight className="text-button-hover dark:text-button" lineClassName="h-3 text-button/30">
            {highlight}
          </WavyHighlight>
        </h1>
        {children}
      </div>
    </header>
  )
}

export default PageHero
