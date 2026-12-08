import { team } from '../../data/about'

function Team() {
  return (
    <section id="team" className="scroll-mt-44 bg-transparent py-20 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <div className="mb-20 space-y-4">
          <h2 className="text-5xl font-black tracking-tighter text-primaryHeading md:text-6xl dark:text-dark-heading">
            تعرف على <span className="text-button">فريقنا</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg font-medium text-text-muted opacity-80 dark:text-text-muted-dark">عقول مبدعة تعمل بشغف لتمكين الكوادر العربية وربطها بفرص المستقبل.</p>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="group flex flex-col items-center">
              <div className={`wavy-clip relative mb-6 aspect-[4/5] w-full overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl dark:opacity-80 ${member.tint}`}>
                <img src={member.image} alt={member.name} className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:blur-[2px] group-hover:grayscale-0" />
                <div className="absolute inset-0 flex items-center justify-center gap-3 bg-button/20 opacity-0 backdrop-blur-[2px] transition-all duration-500 group-hover:opacity-100">
                  {['fa-linkedin-in', 'fa-x-twitter'].map((icon) => (
                    <span key={icon} className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-button shadow-lg transition-transform hover:scale-110">
                      <i className={`fa-brands ${icon} text-xl`} />
                    </span>
                  ))}
                </div>
              </div>
              <h4 className="text-2xl font-black text-primaryHeading transition-colors group-hover:text-button dark:text-dark-heading">{member.name}</h4>
              <p className="mt-1 text-sm font-bold tracking-widest text-text-muted uppercase opacity-60 dark:text-text-muted-dark">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
