function PillTabs({ options, value, onChange }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold transition-all md:text-sm ${
            value === option.value ? 'bg-button text-button-title' : 'border border-gray-200 bg-white hover:bg-slate-100 dark:border-border-dark dark:bg-surface-dark dark:text-white dark:hover:bg-white/5'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default PillTabs
