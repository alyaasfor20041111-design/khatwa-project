import PageShell from '../components/layout/PageShell'
import PageHero from '../components/ui/PageHero'
import Lead from '../components/ui/Lead'
import PillNav from '../components/ui/PillNav'
import Story from './about/Story'
import Vision from './about/Vision'
import Reasons from './about/Reasons'
import Testimonials from './about/Testimonials'
import Team from './about/Team'
import { aboutSections } from '../data/about'

function About() {
  return (
    <PageShell title="حول خطوة" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <PageHero badge="اكتشف رحلتنا" title="حول منصة" highlight="خطوة">
        <Lead>
          نحن هنا لنرسم معالم الطريق لمستقبلك المهني. <span className="font-bold text-primaryHeading dark:text-button">خطوة</span> ليست مجرد منصة توظيف، بل هي شريكك الذكي للوصول إلى القمة.
        </Lead>
        <p className="text-xs font-bold opacity-50 dark:text-white/50">آخر تحديث: 12 مايو 2026</p>
      </PageHero>
      <PillNav items={aboutSections} />
      <Story />
      <Vision />
      <Reasons />
      <Testimonials />
      <Team />
    </PageShell>
  )
}

export default About
