import { Link } from 'react-router-dom'
import { supportLinks } from '../../data/navigation'

function TopBar() {
  return (
    <div className="hidden items-center justify-between border-b bg-primaryHeading px-12 py-1.5 md:flex dark:border-white/5 dark:bg-night">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-button opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-button" />
        </span>
        <span className="text-[10px] font-bold tracking-widest text-card dark:text-button">منصة التوظيف الأولى</span>
      </div>

      <ul className="flex items-center gap-4 text-[10px] font-bold text-card">
        {supportLinks.map((link, i) => (
          <li key={link.to} className="flex items-center gap-4">
            {i > 0 && <span className="opacity-20">|</span>}
            <Link to={link.to} className="transition-colors hover:text-button dark:text-white/70">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TopBar
