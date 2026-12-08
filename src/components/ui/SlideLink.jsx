import { Link } from 'react-router-dom'

function SlideLink({ to, children }) {
  return (
    <div className="pt-10 text-center">
      <Link to={to} className="group relative inline-block overflow-hidden rounded-[2.5rem] bg-primaryHeading px-12 py-5 font-black text-white dark:bg-white dark:text-primaryHeading">
        <span className="relative z-10">{children}</span>
        <span className="absolute inset-0 translate-y-full bg-button transition-transform duration-500 group-hover:translate-y-0" />
      </Link>
    </div>
  )
}

export default SlideLink
