const cell = 'flex min-h-14 items-center gap-3 border-b border-card px-5 focus-within:bg-input/10 md:border-b-0 dark:border-border-dark dark:focus-within:bg-input-dark/20'
const control = 'w-full border-none bg-transparent py-4 text-sm text-primaryHeading outline-none focus:ring-0 md:text-base dark:text-dark-heading'

function SearchWithLocation({ query, onQuery, location, onLocation, placeholder, allLabel, options }) {
  return (
    <form onSubmit={(e) => e.preventDefault()} role="search" className="mx-auto mt-8 w-full max-w-4xl">
      <div className="grid w-full grid-cols-1 items-stretch overflow-hidden rounded-[2rem] border border-card bg-white shadow-md transition-all duration-300 focus-within:border-button focus-within:ring-2 focus-within:ring-button md:grid-cols-[1fr_auto_1fr_auto] md:rounded-3xl dark:border-border-dark dark:bg-input-dark">
        <div className={cell}>
          <i className="fa-solid fa-magnifying-glass text-primaryHeading dark:text-button" />
          <input type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder={placeholder} aria-label={placeholder} className={`h-full placeholder:text-text-muted ${control}`} />
        </div>
        <div aria-hidden="true" className="hidden w-px shrink-0 self-center bg-card md:block md:h-8 dark:bg-border-dark" />
        <div className={cell}>
          <i className="fa-solid fa-location-dot text-primaryHeading dark:text-button" />
          <select value={location} onChange={(e) => onLocation(e.target.value)} aria-label="الموقع" className={`cursor-pointer appearance-none ${control}`}>
            <option value="" className="dark:bg-input-dark">
              {allLabel}
            </option>
            {options.map((o) => (
              <option key={o.value} value={o.value} className="dark:bg-input-dark">
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 bg-primaryHeading px-10 text-base font-bold text-white shadow-lg transition-all hover:scale-[1.02] md:w-auto md:rounded-e-2xl dark:bg-button dark:text-button-text-dark">
          <i className="fa-solid fa-magnifying-glass text-sm" />
          <span>بحث</span>
        </button>
      </div>
    </form>
  )
}

export default SearchWithLocation
