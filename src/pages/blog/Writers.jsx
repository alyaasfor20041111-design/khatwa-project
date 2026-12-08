import { writers } from '../../data/blog'

const socials = ['fa-facebook-f', 'fa-x-twitter', 'fa-linkedin-in']

function Writers() {
  return (
    <section id="writers" className="mx-auto max-w-6xl scroll-mt-44 py-20">
      <div className="mb-20 flex items-center gap-6">
        <h2 className="text-3xl font-black tracking-wide whitespace-nowrap text-primaryHeading md:text-4xl dark:text-dark-heading">
          أهم <span className="text-button">كتاب المدونة</span>
        </h2>
        <div className="h-[1px] flex-grow rounded-full bg-gradient-to-l from-button/40 to-transparent" />
      </div>

      <ul className="grid grid-cols-1 gap-12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {writers.map((writer) => (
          <li key={writer.name} className="group relative rounded-[2.5rem] border border-card bg-surface p-6 pt-12 shadow-sm transition-all duration-500 hover:border-button/40 hover:shadow-xl dark:border-border-dark dark:bg-surface-dark">
            <div className="absolute -top-10 right-6 z-10">
              <div className="relative rounded-3xl bg-surface p-1 shadow-xl dark:bg-surface-dark">
                <div className="absolute inset-0 rounded-3xl bg-button opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-20" />
                <img src={writer.photo} alt={writer.name} className="relative z-10 h-20 w-20 rounded-2xl object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              </div>
            </div>
            <div className="space-y-4 pt-4">
              <h3 className="text-xl font-black text-primaryHeading transition-colors duration-300 group-hover:text-button dark:text-dark-heading">{writer.name}</h3>
              <span className="inline-flex items-center rounded-full bg-button/10 px-3 py-1 text-xs font-bold text-button dark:bg-button/20">{writer.role}</span>
            </div>
            <div className="mt-6 flex items-center gap-3 border-t border-card pt-5 dark:border-border-dark">
              {socials.map((icon) => (
                <span key={icon} className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-400 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-button hover:text-white dark:bg-white/5">
                  <i className={`fa-brands ${icon} text-xs`} />
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Writers
