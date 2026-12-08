import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import JobCard from '../components/cards/JobCard'
import ReviewCard from '../components/cards/ReviewCard'
import PeopleSection from '../components/sections/PeopleSection'
import PulseBadge from '../components/ui/PulseBadge'
import SlideLink from '../components/ui/SlideLink'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { companies } from '../data/companies'
import { companyProfile as profile, profileTabs } from '../data/companyProfile'

const tabIds = profileTabs.map((t) => t.id)
const iconButton = 'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-card bg-input text-primaryHeading transition-all hover:scale-105 dark:border-border-dark dark:bg-input-dark dark:text-button'

function CompanyProfile() {
  const { id } = useParams()
  const company = companies.find((c) => c.id === Number(id)) ?? companies[0]
  const [first, ...rest] = company.name.split(' ')
  const active = useScrollSpy(tabIds, 200)
  const [following, setFollowing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [shared, setShared] = useState(false)

  const facts = [
    { label: 'الموقع الرئيسي', value: `${profile.city}، ${company.country}` },
    { label: 'حجم الطاقم والشركة', value: profile.staff },
    { label: 'قسم التوظيف المباشر', value: profile.email, className: 'break-all text-lg' },
    { label: 'رقم التواصل الموحد', value: profile.phone, ltr: true },
  ]

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      try {
        return await navigator.share({ title: `${company.name} | خطوة`, text: `شاهد صفحة «${company.name}» على منصة خطوة`, url })
      } catch (err) {
        if (err.name === 'AbortError') return
      }
    }
    await navigator.clipboard?.writeText(url)
    setShared(true)
  }

  return (
    <div className="w-full overflow-x-hidden bg-input font-primary transition-colors duration-500 selection:bg-button/30 dark:bg-bg-dark">
      <title>{`${company.name} | خطوة`}</title>
      <div className="group/header relative overflow-hidden border-b border-card bg-surface shadow-2xl transition-all duration-500 dark:border-border-dark dark:bg-surface-dark">
        <div className="relative h-64 w-full overflow-hidden bg-slate-200 sm:h-80 md:h-[26rem] lg:h-[32rem] dark:bg-input-dark">
          <img src={profile.cover} alt="غلاف الشركة" fetchPriority="high" className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover/header:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-input via-input/20 to-input/30 transition-colors duration-500 dark:to-surface-dark" />
        </div>

        <div className="relative z-10 -mt-20 px-4 pb-12 sm:-mt-24 sm:px-8 md:-mt-28 md:px-16 lg:px-24">
          <div className="flex flex-col gap-6 border-b border-card/60 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-border-dark">
            <div className="space-y-2">
              <h1 className="text-xl leading-tight font-black tracking-tight text-white sm:text-2xl md:text-3xl lg:text-4xl dark:text-dark-heading">
                {first} <span className="relative inline-block text-button-hover dark:text-button">{rest.join(' ')}</span>
              </h1>
              <Link to="/companies" className="group inline-flex items-center gap-1.5 text-xs font-bold text-white transition hover:text-button-hover sm:text-sm dark:text-text-muted-dark dark:hover:text-button">
                <span>صفحة الشركة على خطوة</span>
                <i className="fa-solid fa-arrow-left text-xs transition-transform group-hover:-translate-x-1" />
              </Link>
            </div>
            <div className="mt-3 flex shrink-0 items-center gap-2.5 sm:justify-end">
              <button type="button" onClick={() => setFollowing(!following)} aria-pressed={following} className="cursor-pointer rounded-xl bg-primaryHeading px-6 py-2.5 text-sm font-black text-white transition-all hover:bg-button-hover focus:outline-none dark:bg-button dark:text-button-text-dark">
                {following ? 'تتابع ✓' : 'متابعة'}
              </button>
              <button type="button" onClick={() => setSaved(!saved)} aria-pressed={saved} aria-label="حفظ" className={iconButton}>
                <i className={`${saved ? 'fa-solid' : 'fa-regular'} fa-bookmark`} />
              </button>
              <button type="button" onClick={share} aria-label="مشاركة" className={iconButton}>
                <i className="fa-solid fa-share-nodes" />
              </button>
            </div>
          </div>
          {shared && (
            <p role="status" className="mt-3 animate-fade-in text-sm font-bold text-button-hover dark:text-button">
              تم نسخ رابط الصفحة. يمكنك لصقه ومشاركته.
            </p>
          )}

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="overflow-hidden rounded-3xl border border-card bg-input p-6 transition-all duration-300 dark:border-border-dark/60 dark:bg-input-dark">
                <p className="mb-1.5 text-xs font-bold text-text-muted opacity-75 md:text-sm dark:text-text-muted-dark">{fact.label}</p>
                <p dir={fact.ltr ? 'ltr' : undefined} className={`font-black text-primaryHeading tabular-nums dark:text-dark-heading ${fact.ltr ? 'text-right' : ''} ${fact.className ?? 'text-lg md:text-xl'}`}>
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mt-10 pt-2" aria-hidden="true">
            <div className="h-[5px] w-full rounded-full bg-button/20" />
            <div className="absolute top-[8px] right-0 h-[5px] w-1/4 rounded-full bg-button-hover dark:bg-button" />
          </div>

          <nav className="sticky top-20 z-40 mt-10 w-full border-b border-card bg-surface/90 px-2 backdrop-blur md:top-24 dark:border-border-dark dark:bg-surface-dark/90">
            <div className="no-scrollbar flex items-center gap-x-6 overflow-x-auto scroll-smooth md:gap-x-10">
              {profileTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => document.getElementById(tab.id)?.scrollIntoView({ behavior: 'smooth' })}
                  aria-current={active === tab.id}
                  className={`-mb-px flex-shrink-0 cursor-pointer border-b-[3px] px-1 pt-4 pb-4 text-sm transition-all md:text-base ${
                    active === tab.id ? 'border-button-hover font-black text-button-hover dark:border-button dark:text-button' : 'border-transparent font-bold text-text-muted hover:text-primaryHeading dark:text-text-muted-dark'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </nav>

          <section id="cp-about" className="mt-12 scroll-mt-44 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-black text-primaryHeading dark:text-dark-heading">معلومات الشركة التفصيلية</h2>
              <p className="max-w-6xl text-lg leading-relaxed font-medium text-text-muted dark:text-text-muted-dark">
                {company.name} {profile.about}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {profile.gallery.map((img) => (
                <div key={img.alt} className={`group relative overflow-hidden border border-card bg-input shadow-md dark:border-border-dark dark:bg-input-dark ${img.size}`}>
                  <img src={img.src} alt={img.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </section>

          <PeopleSection id="cp-people" title="التق بـ" highlight="فريق العمل" people={profile.team} />

          <section id="cp-overview" className="scroll-mt-44 overflow-hidden py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-16 space-y-4 text-center">
                <h2 className="text-3xl leading-tight font-black text-primaryHeading md:text-5xl dark:text-dark-heading">ماذا يقولون عن العمل معنا؟</h2>
                <p className="mx-auto max-w-2xl px-4 text-sm leading-relaxed font-medium text-text-muted sm:text-base dark:text-text-muted-dark">
                  آراء وتقييمات حقيقية من موظفينا وكوادرنا حول بيئة العمل، التطور المهني، والشفافية داخل الشركة.
                </p>
                <div className="mx-auto h-1.5 w-24 rounded-full bg-button opacity-80" />
              </div>
              <div className="grid grid-cols-1 items-stretch justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
                {profile.reviews.map((review) => (
                  <ReviewCard key={review.name} review={review} />
                ))}
              </div>
            </div>
          </section>

          <section id="cp-jobs" className="scroll-mt-44 space-y-16 border-t border-gray-100 py-20 dark:border-white/5">
            <div className="space-y-4 text-center">
              <PulseBadge className="rounded-full px-6 py-2">فرص حصرية ومباشرة</PulseBadge>
              <h2 className="text-4xl leading-tight font-black text-primaryHeading md:text-6xl dark:text-white">
                وظائف في {first} <span className="text-button">{rest.join(' ')}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {profile.jobs.map((job) => (
                <JobCard key={job.id} job={{ ...job, subtitle: company.name }} detail="salary" detailIcon="fa-solid fa-sack-dollar" />
              ))}
            </div>
            <SlideLink to="/jobs">جميع وظائف الشركة</SlideLink>
          </section>
        </div>
      </div>
    </div>
  )
}

export default CompanyProfile
