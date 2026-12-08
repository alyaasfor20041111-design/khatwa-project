import { reasons } from '../../data/about'

function Reasons() {
  return (
    <section id="why" className="scroll-mt-44 bg-transparent py-20 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20 space-y-4">
          <h2 className="text-4xl font-black tracking-tight text-primaryHeading md:text-5xl dark:text-dark-heading">
            لماذا يختار المحترفون <span className="text-button">خطوة</span>؟
          </h2>
          <div className="h-1.5 w-20 rounded-full bg-button" />
        </div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16">
          {reasons.map((reason) => (
            <div key={reason.title} className="group space-y-6 p-2">
              <div className="origin-right text-button opacity-30 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100 dark:opacity-40">
                <i className={`fa-solid ${reason.icon} text-5xl md:text-6xl`} />
              </div>
              <h3 className="text-2xl font-black text-primaryHeading transition-colors group-hover:text-button dark:text-dark-heading">{reason.title}</h3>
              <p className="border-r-4 border-border pr-6 text-lg leading-relaxed text-text-muted transition-all duration-500 group-hover:border-button dark:border-border-dark dark:text-text-muted-dark">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reasons
