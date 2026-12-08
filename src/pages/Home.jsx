import PageShell from '../components/layout/PageShell'
import Hero from './home/Hero'
import Categories from './home/Categories'
import JobsShowcase from './home/JobsShowcase'
import Steps from './home/Steps'
import WhyUs from './home/WhyUs'
import BlogPreview from '../components/sections/BlogPreview'
import EmployerCta from './home/EmployerCta'
import { featuredOffers, latestJobs } from '../data/jobs'

function Home() {
  return (
    <PageShell title="الصفحة الرئيسية" className="space-y-8 md:space-y-12">
      <Hero />
      <Categories />
      <JobsShowcase
        badge="فرص عمل مباشرة"
        title="أحدث الوظائف"
        highlight="المضافة"
        text="انضم إلى كبرى الشركات العالمية وابدأ رحلتك المهنية اليوم من خلال منصتنا الموثوقة."
        jobs={latestJobs}
        cta="استكشاف جميع الوظائف (250+)"
      />
      <Steps />
      <JobsShowcase
        badge="عروض حصرية ومباشرة"
        title="آخر العروض"
        highlight="المرفوعة"
        text="اكتشف أحدث الفرص والعروض المهنية المرفوعة حديثاً عبر منصتنا وتقدم الآن."
        jobs={featuredOffers}
        cta="جميع العروض المرفوعة"
      />
      <WhyUs />
      <BlogPreview />
      <EmployerCta />
    </PageShell>
  )
}

export default Home
