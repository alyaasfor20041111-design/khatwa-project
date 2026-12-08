const fieldClass = 'w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-primaryHeading outline-none transition focus:border-button focus:ring-1 focus:ring-button/30 dark:border-card-dark dark:text-white'

function OutlinedField({ as: Tag = 'input', label, required, optional, readOnly, className = '', children, ...props }) {
  return (
    <label className="group relative block">
      <span className="absolute -top-2.5 right-4 z-10 bg-white px-2 text-[11px] font-bold text-gray-400 transition-colors group-focus-within:text-button dark:bg-surface-dark dark:text-card/40">
        {label} {required && <span className="text-red-500">*</span>}
        {optional && <span className="text-gray-400 dark:text-card/30">(اختياري)</span>}
      </span>
      <Tag readOnly={readOnly} className={`${fieldClass} ${readOnly ? 'bg-gray-50/50 dark:bg-input-dark/40' : 'bg-transparent'} ${className}`} {...props}>
        {children}
      </Tag>
    </label>
  )
}

export default OutlinedField
