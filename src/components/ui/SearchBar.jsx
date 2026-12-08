function SearchBar({ value, onChange, onSubmit, placeholder, className = 'bg-surface dark:bg-surface-dark' }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.()
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="group relative mx-auto w-full max-w-3xl">
      <div className="relative flex items-center">
        <i className="fa-solid fa-magnifying-glass pointer-events-none absolute start-5 text-primaryHeading dark:text-button" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className={`block w-full rounded-3xl border border-card p-5 ps-14 text-sm text-primaryHeading shadow-sm outline-none placeholder:text-text-muted transition-all focus:border-button focus:ring-2 focus:ring-button md:pe-32 md:text-base dark:border-border-dark dark:text-white ${className}`}
        />
        <button type="submit" className="absolute end-3 top-2.5 bottom-2.5 hidden cursor-pointer rounded-2xl bg-primaryHeading px-8 font-bold text-white shadow-lg transition-all hover:scale-105 active:scale-95 md:block dark:bg-button dark:text-button-text-dark">
          بحث
        </button>
      </div>
    </form>
  )
}

export default SearchBar
