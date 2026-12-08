import PulseBadge from '../../components/ui/PulseBadge'
import WavyHighlight from '../../components/ui/WavyHighlight'
import { visionStats } from '../../data/about'

const avatars = [1, 2, 3].map((n) => `https://i.pravatar.cc/100?u=${n}`)

function Vision() {
  return (
    <section id="who" className="relative scroll-mt-44 overflow-visible bg-transparent py-16 transition-colors duration-500 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2 lg:gap-24">
          <div className="relative order-2 py-12 md:py-0 lg:order-1">
            <div className="relative mx-auto max-w-[480px] lg:ml-0">
              <div className="group relative z-10 overflow-hidden rounded-[2.5rem] border-4 border-surface shadow-2xl transition-all duration-500 md:rounded-[3.5rem] md:border-[10px] dark:border-surface-dark">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="رؤيتنا" className="h-[350px] w-full object-cover transition-transform duration-1000 group-hover:scale-110 md:h-[550px]" />
                <div className="absolute inset-0 bg-gradient-to-tr from-button/30 to-transparent mix-blend-overlay" />
              </div>

              <div className="absolute -top-6 -right-4 z-20 animate-bounce-slow rounded-2xl border border-card bg-surface/95 p-4 shadow-xl backdrop-blur-xl md:-top-10 md:-right-10 md:rounded-3xl md:p-5 dark:border-border-dark dark:bg-surface-dark/95">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 md:h-12 md:w-12 md:rounded-2xl dark:bg-blue-500/20 dark:text-blue-400">
                    <i className="fa-solid fa-chart-line text-lg md:text-xl" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-primaryHeading md:text-sm dark:text-button">نمو متسارع</div>
                    <div className="text-[9px] font-bold tracking-wider text-text-muted uppercase md:text-[10px] dark:text-text-muted-dark">+25% هذا الشهر</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -left-4 z-20 animate-float rounded-[2rem] border border-card bg-surface/95 p-5 shadow-2xl backdrop-blur-xl md:-bottom-12 md:-left-12 md:p-6 dark:border-border-dark dark:bg-surface-dark/95">
                <div className="space-y-4">
                  <div className="flex justify-center -space-x-3 rtl:space-x-reverse">
                    {avatars.map((src) => (
                      <img key={src} src={src} alt="" className="h-8 w-8 rounded-full border-2 border-surface shadow-sm md:h-10 md:w-10 dark:border-surface-dark" />
                    ))}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-button text-[9px] font-bold text-white md:h-10 md:w-10 md:text-[10px] dark:border-surface-dark">+12k</div>
                  </div>
                  <p className="text-center text-[10px] font-black tracking-widest text-primaryHeading uppercase md:text-xs dark:text-text-muted-dark">انضموا إلينا مؤخراً</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 space-y-8 text-center md:space-y-10 lg:order-2 lg:text-right">
            <div className="space-y-6">
              <PulseBadge className="rounded-xl bg-button/5 px-4 py-2 dark:bg-button/10">رؤيتنا لعام 2026</PulseBadge>
              <h2 className="text-4xl leading-[1.15] font-black text-primaryHeading md:text-5xl lg:text-6xl dark:text-dark-heading">
                نرسم ملامح
                <br />
                <WavyHighlight lineClassName="h-3 text-button/20 dark:text-button/40" strokeWidth={6}>
                  التوظيف الذكي
                </WavyHighlight>
              </h2>
              <p className="mx-auto max-w-xl text-base leading-relaxed font-medium text-text-muted md:text-lg lg:mx-0 dark:text-text-muted-dark">
                نحن لا نقوم بمجرد الوساطة، بل نعيد تعريف العلاقة بين الموهبة والفرصة من خلال تقنيات تعتمد على{' '}
                <span className="font-bold text-primaryHeading dark:text-button">البيانات السلوكية</span> لضمان التوافق الثقافي والمهني.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
              {visionStats.map((stat) => (
                <div key={stat.label} className={`group cursor-pointer rounded-[2.5rem] border border-card bg-surface p-6 shadow-sm transition-all duration-500 hover:shadow-xl dark:border-border-dark dark:bg-surface-dark ${stat.card}`}>
                  <div className="flex items-center gap-5">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500 group-hover:text-white ${stat.tile}`}>
                      <i className={`fa-solid ${stat.icon} text-xl`} />
                    </div>
                    <div>
                      <div className={`text-2xl font-black text-primaryHeading ${stat.number}`}>{stat.value}</div>
                      <div className="text-[10px] font-bold text-text-muted uppercase dark:text-text-muted-dark">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Vision
