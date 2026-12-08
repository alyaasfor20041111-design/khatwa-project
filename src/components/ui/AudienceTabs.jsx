import { audiences } from '../../data/help'

function AudienceTabs({ value, onChange }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {audiences.map((audience) => (
        <button
          key={audience.id}
          type="button"
          onClick={() => onChange(audience.id)}
          aria-pressed={value === audience.id}
          className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold transition-all md:text-sm ${
            value === audience.id ? 'bg-button text-button-title' : 'border border-gray-200 bg-white dark:border-border-dark dark:bg-surface-dark dark:text-white'
          }`}
        >
          {audience.label}
        </button>
      ))}
    </div>
  )
}

export default AudienceTabs
