import { successStories, trustStats } from '../../data/home'
import PulseBadge from '../../components/ui/PulseBadge'

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-transparent py-28">
      <div className="absolute top-1/2 left-1/2 -z-10 h-full w-full -translate-x-1/2 -translate-y-1/2">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-button/5 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-primaryHeading/5 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-screen-xl px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="space-y-10 text-center lg:sticky lg:top-24 lg:col-span-5 lg:text-right">
            <PulseBadge className="rounded-2xl px-5 py-2 text-[11px] tracking-[0.2em] shadow-sm">قيمنا الجوهرية</PulseBadge>
            <div className="space-y-6">
              <h2 className="text-5xl leading-[1.1] font-black tracking-tight text-primaryHeading md:text-6xl dark:text-white">
                لماذا يختارنا
                <br />
                <span className="mt-2 inline-block text-button">المحترفون؟</span>
              </h2>
              <p className="text-lg leading-[1.8] font-medium text-text-muted md:text-xl dark:text-gray-400">
                نحن نؤمن أن الثقة هي أساس كل نجاح. لذا، كرسنا منصتنا لتكون الملاذ الآمن والشفاف الذي يربط بين الكفاءات الحقيقية والفرص الموثوقة بعيداً عن ضجيج الاحتيال.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 pt-6">
              {trustStats.map((stat, i) => (
                <div key={stat.label} className={`space-y-1 ${i ? 'border-r border-gray-100 pr-8 dark:border-white/10' : ''}`}>
                  <div className="text-4xl font-black text-primaryHeading dark:text-white">{stat.value}</div>
                  <div className="text-xs font-black tracking-widest text-button uppercase opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {successStories.map((story) => (
              <div
                key={story.title}
                className={`group flex cursor-pointer flex-col items-center gap-8 rounded-[3.5rem] border border-gray-100 bg-white p-10 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] md:flex-row md:items-start dark:border-white/5 dark:bg-card-dark ${story.offset ? 'lg:mr-12' : ''}`}
              >
                <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-[2rem] text-3xl shadow-inner transition-all duration-700 group-hover:rotate-[360deg] group-hover:text-white ${story.tile}`}>
                  <i className={story.icon} />
                </div>
                <div className="space-y-2 text-center md:text-right">
                  <h4 className="text-2xl font-black text-primaryHeading transition-colors duration-300 group-hover:text-button dark:text-white">{story.title}</h4>
                  <p className="leading-relaxed font-bold text-text-muted dark:text-gray-400">
                    {story.before} <span className="px-1 text-button">{story.count}</span> {story.after}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs
