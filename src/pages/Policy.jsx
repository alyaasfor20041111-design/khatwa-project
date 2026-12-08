import PageShell from '../components/layout/PageShell'
import PageHero from '../components/ui/PageHero'
import Lead from '../components/ui/Lead'
import DashedCta from '../components/ui/DashedCta'
import { cookieTypes, protections, userRights } from '../data/policy'

const card = 'rounded-[2rem] border border-card bg-surface p-8 shadow-sm transition-all duration-500 hover:border-button/40 dark:border-border-dark dark:bg-surface-dark'
const iconTile = 'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-transparent bg-icon/10 text-xl text-primaryHeading dark:border-button/20 dark:bg-card-dark dark:text-button'

function Policy() {
  return (
    <PageShell title="السياسة والخصوصية" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <PageHero badge="التزامنا تجاه أمنك الرقمي" title="بيان الخصوصية" highlight="وميثاق الأمان">
        <Lead>
          في منصة <span className="font-bold text-primaryHeading italic dark:text-button">خطوة</span>، نؤمن أن خصوصيتك ليست مجرد خيار، بل هي حق أساسي. نحن نلتزم بأعلى معايير التشفير العالمية لضمان رحلة مهنية آمنة وشفافة تماماً.
        </Lead>
      </PageHero>

      <div className="flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-8">
        <section className={`group ${card}`}>
          <div className="mb-6 flex items-center gap-4">
            <div className={`${iconTile} transition-transform group-hover:rotate-12`}>
              <i className="fa-solid fa-shield-halved" />
            </div>
            <h2 className="text-2xl font-black text-primaryHeading dark:text-dark-heading">لماذا نجمع البيانات؟</h2>
          </div>
          <p className="leading-relaxed font-medium text-text-muted dark:text-text-muted-dark">
            نحن نجمع فقط الحد الأدنى من المعلومات اللازمة لتخصيص تجربتك وتحسين جودة مطابقة الوظائف. كل قطعة بيانات يتم جمعها تهدف حصرياً لتسهيل وصولك إلى فرصك المهنية المستقبلية.
          </p>
        </section>

        <section className={card}>
          <div className="mb-6 flex items-center gap-4">
            <div className={iconTile}>
              <i className="fa-regular fa-clock" />
            </div>
            <h2 className="text-2xl font-black text-primaryHeading dark:text-dark-heading">ملفات تعريف الارتباط</h2>
          </div>
          <ul className="space-y-4">
            {cookieTypes.map((item) => (
              <li key={item.title} className="rounded-xl border border-card bg-input p-4 transition-colors hover:bg-white dark:border-border-dark dark:bg-input-dark dark:hover:bg-card-dark">
                <span className="block text-sm font-black text-primaryHeading dark:text-button">● {item.title}</span>
                <p className="mt-1 text-xs text-text-muted dark:text-text-muted-dark">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="relative overflow-hidden rounded-[3rem] border border-transparent bg-primaryHeading p-8 text-white transition-all duration-500 md:col-span-2 md:p-12 dark:border-button/10 dark:bg-card-dark">
          <svg className="absolute top-0 left-0 opacity-10 dark:opacity-5" width="400" height="400" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.5" />
          </svg>
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
            <div className="space-y-4">
              <h2 className="text-3xl leading-tight font-black text-button">تشفير بمستوى بنكي</h2>
              <p className="text-text-muted-dark opacity-90">نحن لا نكتفي بحفظ البيانات، بل نقوم بتشفيرها باستخدام بروتوكولات SSL المتقدمة لضمان استقرار خصوصيتك.</p>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
              {protections.map((item) => (
                <li key={item.title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-surface-dark p-6 dark:border-button/10 dark:bg-bg-dark">
                  <span className="text-2xl text-button">{item.emoji}</span>
                  <div>
                    <h4 className="mb-1 text-lg font-bold text-white dark:text-button">{item.title}</h4>
                    <p className="text-xs text-text-muted-dark opacity-80">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[2.5rem] border border-card bg-surface p-8 shadow-lg md:col-span-2 md:p-12 dark:border-border-dark dark:bg-surface-dark">
          <h2 className="mb-10 text-center text-2xl font-black text-primaryHeading md:text-3xl dark:text-dark-heading">أنت المتحكم الأول والأخير</h2>
          <ul className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {userRights.map((right) => (
              <li key={right.title} className="group space-y-3">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-input text-3xl shadow-inner transition-transform group-hover:scale-110 dark:bg-input-dark">{right.emoji}</div>
                <h4 className="text-base font-bold text-primaryHeading dark:text-button">{right.title}</h4>
                <p className="px-2 text-xs text-text-muted dark:text-text-muted-dark">{right.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <DashedCta
        title="هل لديك استفسار حول خصوصيتك؟"
        text="فريق الامتثال الأمني لدينا جاهز للرد على تساؤلاتك. نحن نقوم بتحديث هذه السياسة دورياً لضمان مواكبة أحدث معايير الأمان."
        action="تواصل مع مسؤول الأمان"
        to="/contact"
      />
    </PageShell>
  )
}

export default Policy
