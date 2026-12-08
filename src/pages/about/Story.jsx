import PulseBadge from '../../components/ui/PulseBadge'
import { storyStats } from '../../data/about'

function Story() {
  return (
    <section id="about" className="relative scroll-mt-44 overflow-hidden py-10 transition-colors duration-500 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center lg:flex-row">
          <div className="relative z-10 order-2 w-full space-y-8 text-center md:space-y-12 lg:order-1 lg:w-1/2 lg:text-right">
            <div className="space-y-6">
              <PulseBadge className="rounded-full px-5 py-2 text-xs tracking-wide md:text-sm dark:bg-button/20">قصتنا وقيمنا</PulseBadge>
              <h2 className="text-3xl leading-[1.15] font-black tracking-tight text-primaryHeading sm:text-4xl md:text-5xl lg:text-6xl dark:text-dark-heading">
                نصنع <span className="text-button italic">المستقبل</span>
                <br className="hidden sm:block" /> بخطوات واثقة ومدروسة
              </h2>
            </div>

            <div className="mx-auto max-w-2xl space-y-6 text-sm leading-relaxed text-text-muted md:text-lg lg:mx-0 dark:text-text-muted-dark">
              <p className="relative border-button/30 lg:border-r-4 lg:pr-6 dark:border-button">
                في <span className="font-bold text-button">خطوة</span>، نؤمن بأن العمل ليس مجرد وظيفة، بل هو مسار لتحقيق الذات. نحن نعمل كجسر ذكي يربط المبدعين بأماكن عملهم المثالية.
              </p>
              <p>
                منذ انطلاقنا، قررنا تغيير قواعد اللعبة في التوظيف عبر مطابقة تعتمد على{' '}
                <span className="font-bold text-primaryHeading underline decoration-button/30 decoration-2 underline-offset-8 dark:text-button">الكفاءة والشغف</span>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-card pt-6 sm:grid-cols-3 md:gap-10 dark:border-border-dark">
              {storyStats.map((stat, i) => (
                <div key={stat.label} className={`group ${i === storyStats.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
                  <div className="text-2xl font-black text-primaryHeading transition-transform group-hover:scale-105 md:text-4xl dark:text-button">{stat.value}</div>
                  <div className="text-[10px] font-bold text-text-muted uppercase md:text-xs dark:text-text-muted-dark">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative order-1 w-full lg:order-2 lg:w-1/2">
            <div className="relative mx-auto aspect-square w-full max-w-[500px] lg:mr-auto lg:ml-0">
              <div className="absolute -top-10 -right-10 h-32 w-32 animate-pulse rounded-full bg-button/20 blur-3xl dark:bg-button/10" />
              <div className="group absolute top-0 left-0 z-20 h-[85%] w-[85%] overflow-hidden rounded-[2.5rem] border-4 border-surface shadow-2xl md:rounded-[3.5rem] md:border-[10px] dark:border-surface-dark">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="الفريق" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="absolute right-0 bottom-0 z-30 hidden h-[55%] w-[55%] animate-float overflow-hidden rounded-[1.5rem] border-4 border-surface shadow-2xl sm:block md:rounded-[2.5rem] md:border-[10px] dark:border-surface-dark">
                <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=600" alt="بيئة العمل" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -top-4 -right-4 z-40 animate-bounce-slow rounded-2xl border border-card bg-surface p-3 shadow-2xl sm:top-10 sm:-right-8 md:rounded-3xl md:p-5 dark:border-border-dark dark:bg-surface-dark">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-button text-white shadow-lg md:h-12 md:w-12 md:rounded-2xl">
                    <i className="fa-solid fa-rocket text-sm md:text-xl" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-primaryHeading md:text-xl dark:text-button">+5000</div>
                    <div className="text-[8px] font-bold text-text-muted md:text-[10px] dark:text-text-muted-dark">توظيف شهري</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Story
