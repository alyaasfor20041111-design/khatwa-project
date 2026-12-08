import { Link } from 'react-router-dom'

function AppLink({ to, className = '', children }) {
  if (!to) return <span className={`cursor-default opacity-60 ${className}`}>{children}</span>

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}

export default AppLink
