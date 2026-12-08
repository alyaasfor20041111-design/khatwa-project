const socials = ['fa-facebook-f', 'fa-x-twitter', 'fa-linkedin-in']

function PersonCard({ name, role, photo }) {
  return (
    <li className="group relative rounded-[2.5rem] border border-card bg-surface p-6 pt-12 shadow-sm transition-all duration-500 hover:border-button/40 hover:shadow-xl dark:border-border-dark dark:bg-surface-dark">
      <div className="absolute -top-10 right-6 z-10">
        <div className="relative rounded-3xl bg-surface p-1 shadow-xl dark:bg-surface-dark">
          <div className="absolute inset-0 rounded-3xl bg-button opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-20" />
          <img src={photo} alt={name} className="relative z-10 h-20 w-20 rounded-2xl object-cover object-top transition-transform duration-500 group-hover:scale-105" />
        </div>
      </div>
      <div className="space-y-4 pt-4">
        <h3 className="text-xl font-black text-primaryHeading transition-colors duration-300 group-hover:text-button dark:text-dark-heading">{name}</h3>
        <span className="inline-flex items-center rounded-full bg-button/10 px-3 py-1 text-xs font-bold text-button dark:bg-button/20">{role}</span>
      </div>
      <div className="mt-6 flex items-center gap-3 border-t border-card pt-5 dark:border-border-dark">
        {socials.map((icon) => (
          <span key={icon} className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-400 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-button hover:text-white dark:bg-white/5">
            <i className={`fa-brands ${icon} text-xs`} />
          </span>
        ))}
      </div>
    </li>
  )
}

export default PersonCard
