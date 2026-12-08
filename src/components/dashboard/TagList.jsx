function TagList({ items, onRemove, className = '' }) {
  if (!items.length) return null

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((item, i) => (
        <li key={item.key ?? item.label} className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 px-4 py-2 shadow-sm transition-all hover:shadow-md dark:border-card-dark dark:bg-input-dark">
          {item.icon && <i className={`${item.icon} text-sm`} />}
          {item.href ? (
            <a href={item.href} target="_blank" rel="noreferrer" className="text-xs font-bold text-gray-500 hover:text-button dark:text-card">
              {item.label}
            </a>
          ) : (
            <span className="text-xs font-bold text-primaryHeading dark:text-card">{item.label}</span>
          )}
          {onRemove && (
            <button type="button" onClick={() => onRemove(i)} aria-label={`إزالة ${item.label}`} className="mr-1 cursor-pointer text-[10px] text-gray-300 hover:text-red-500 dark:text-card/30">
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

export default TagList
