import { Link } from 'react-router-dom'
import WavyHighlight from '../../components/ui/WavyHighlight'
import employerImage from '../../assets/images/emp.png'

function EmployerCta() {
  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-[3rem] border border-card bg-surface p-8 md:rounded-[4rem] md:p-16 dark:border-border-dark dark:bg-surface-dark">
          <div className="pointer-events-none absolute top-0 right-0 h-full w-full">
            <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-button/10 blur-[100px]" />
            <div className="absolute top-0 left-0 h-full w-1/2 -translate-x-20 -skew-x-12 bg-button/5 transition-transform duration-1000 group-hover:translate-x-0" />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-12 lg:flex-row">
            <div className="w-full lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 rounded-[3.5rem] bg-button/20 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative aspect-square overflow-hidden rounded-[3rem] border-4 border-white shadow-2xl dark:border-card-dark">
                  <img src={employerImage} alt="توظيف" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="absolute -right-4 -bottom-6 flex animate-bounce-subtle items-center gap-3 rounded-3xl border border-button/10 bg-white p-4 shadow-xl dark:bg-card-dark">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-button/20 text-button">
                    <i className="fa-solid fa-heart" />
                  </div>
                  <span className="text-sm font-black text-primaryHeading italic dark:text-white">فريقك القادم هنا! ✨</span>
                </div>
              </div>
            </div>

            <div className="w-full space-y-6 lg:w-1/2">
              <div className="inline-flex items-center gap-2 rounded-full bg-button/10 px-4 py-2 text-xs font-black text-button uppercase">
                <span>مساحة أصحاب الأعمال</span>
                <i className="fa-solid fa-briefcase" />
              </div>
              <h2 className="text-4xl leading-tight font-black text-primaryHeading md:text-6xl dark:text-dark-heading">
                ابحث عن
                <br />
                <WavyHighlight className="mt-2 text-button">المبدع المناسب</WavyHighlight>
              </h2>
              <p className="text-lg leading-relaxed font-medium text-text-muted md:text-xl dark:text-text-muted-dark">
                نحن نساعدك في الوصول إلى <span className="font-bold text-primaryHeading dark:text-white">أفضل الكفاءات</span> بضغطة زر واحدة، لنبني مستقبلك معاً.
              </p>
              <div className="pt-4">
                <Link
                  to="/dashboard/post-job"
                  className="group/cta relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-button px-12 py-5 text-center text-lg font-black text-white shadow-lg shadow-button/20 transition-all hover:bg-button-hover active:scale-95 sm:w-auto"
                >
                  <span className="relative z-10">أنشر وظيفة</span>
                  <i className="fa-solid fa-plus-circle relative z-10 text-sm transition-transform duration-500 group-hover/cta:rotate-90" />
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EmployerCta
