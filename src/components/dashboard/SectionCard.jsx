import Panel from './Panel'

function SectionCard({ title, icon, action, className = '', children }) {
  return (
    <Panel className={`bg-white p-6 dark:bg-surface-dark ${className}`}>
      <div className="mb-6 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-bold text-primaryHeading dark:text-white">
          <i className={`${icon} text-sm text-button dark:text-icon`} />
          {title}
        </h3>
        {action}
      </div>
      {children}
    </Panel>
  )
}

export default SectionCard
