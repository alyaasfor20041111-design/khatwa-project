import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo/logo.png'

function Logo({ className = '' }) {
  return (
    <Link to="/" className="shrink-0">
      <img src={logo} alt="خطوة" className={className} />
    </Link>
  )
}

export default Logo
