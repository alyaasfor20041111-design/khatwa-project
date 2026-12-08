import { Link } from 'react-router-dom'

function DashedCta({ title, text, action, to }) {
  return (
    <div className="space-y-6 rounded-[2rem] border-2 border-dashed border-button/40 bg-card/30 p-8 text-center md:p-12 dark:bg-card-dark/20">
      <h3 className="text-2xl font-black text-primaryHeading dark:text-dark-heading">{title}</h3>
      <p className="mx-auto max-w-xl text-base font-medium text-text-muted dark:text-text-muted-dark">{text}</p>
      <Link to={to} className="inline-block rounded-full bg-primaryHeading px-10 py-4 font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-button-hover active:scale-95 dark:bg-button dark:text-button-text-dark">
        {action}
      </Link>
    </div>
  )
}

export default DashedCta
