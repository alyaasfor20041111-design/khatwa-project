import Panel from './Panel'

function SectionCard({ title, icon, action, hint, required, optional, className = '', children }) {
  return (
    <Panel className={`bg-white p-6 dark:bg-surface-dark ${className}`}>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-bold text-primaryHeading dark:text-white">
            <i className={`${icon} text-sm text-button dark:text-icon`} />
            {title}
            {required && <span className="font-normal text-red-500">*</span>}
            {optional && <span className="mr-1 text-xs text-gray-400 dark:text-card/30">(اختياري)</span>}
          </h3>
          {action}
        </div>
        {hint && <p className="mt-1.5 text-xs font-bold text-gray-400 dark:text-card/40">{hint}</p>}
      </div>
      {children}
    </Panel>
  )
}

export default SectionCard
