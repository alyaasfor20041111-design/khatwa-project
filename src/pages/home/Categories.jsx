import { categories } from '../../data/home'
import { accents } from '../../data/accents'

function Categories() {
  return (
    <section className="space-y-16 py-10">
      <div className="flex flex-col items-end justify-between gap-6 md:flex-row">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-primaryHeading md:text-5xl dark:text-dark-heading">
            الفئات <span className="text-button">الشائعة</span>
          </h2>
          <p className="text-lg font-medium text-text-muted dark:text-text-muted-dark">استكشف الفرص المتاحة في أكثر المجالات طلباً</p>
        </div>
        <div className="mx-8 hidden h-[2px] flex-grow rounded-full bg-card opacity-50 md:block dark:bg-card-dark" />
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, i) => {
          const accent = accents[category.accent]
          return (
            <div key={category.title} className={`group relative overflow-hidden rounded-[3rem] border border-gray-100 bg-white p-8 text-center transition-all duration-500 hover:scale-105 dark:border-white/5 dark:bg-card-dark ${accent.glow}`}>
              <div className={`absolute -inset-full translate-x-[-100%] -rotate-45 bg-gradient-to-r from-transparent to-transparent transition-transform duration-1000 group-hover:translate-x-[100%] ${accent.shine}`} />
              <div className="relative z-10">
                <div className="relative mx-auto mb-6 h-20 w-20">
                  <div className={`absolute inset-0 scale-0 rounded-full blur-2xl transition-transform duration-700 group-hover:scale-150 ${accent.halo}`} />
                  <div className={`relative flex h-full w-full items-center justify-center rounded-[2rem] transition-all duration-500 ${accent.tile} ${i % 2 ? 'group-hover:rotate-[-15deg]' : 'group-hover:rotate-[15deg]'}`}>
                    <i className={`fa-solid ${category.icon} text-3xl transition-colors duration-500 group-hover:text-white ${accent.icon}`} />
                  </div>
                </div>
                <h3 className={`mb-2 text-xl font-black text-primaryHeading transition-colors dark:text-dark-heading ${accent.title}`}>{category.title}</h3>
                <p className="text-sm font-medium text-text-muted opacity-80 dark:text-text-muted-dark">{category.count} فرصة عمل</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Categories
