function Panel({ as: Tag = 'section', className = '', children }) {
  return <Tag className={`rounded-xl border border-gray-100 shadow-sm transition-colors duration-300 dark:border-card-dark ${className}`}>{children}</Tag>
}

export default Panel
