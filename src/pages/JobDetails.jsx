import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import Modal from '../components/ui/Modal'
import ExpandableText from '../components/ui/ExpandableText'
import RoleIcon from '../components/jobs/RoleIcon'
import SimilarJobCard from '../components/jobs/SimilarJobCard'
import { VerifiedBadge } from '../components/jobs/JobMeta'
import { getAllJobs } from '../utils/publishedJobs'
import { truncate } from '../utils/jobs'

const panel = 'rounded-[2.5rem] border border-card bg-white p-6 transition-all duration-500 sm:p-10 dark:border-border-dark dark:bg-surface-dark'
const heading = 'text-2xl font-black text-primaryHeading dark:text-dark-heading'
const intro = 'text-sm leading-7 font-medium text-text-muted dark:text-text-muted-dark'
const body = 'pt-2 text-base leading-8 text-primaryHeading dark:text-text-muted-dark'
const similarLimit = 6

const sections = [
  {
    key: 'description',
    title: 'الوصف الوظيفي',
    intro: 'يوفّر هذا القسم قائمة بالمهام والمسؤوليات العملية المتوقعة: ما ستفعله يوميًا أو أسبوعيًا، ومع من تتعاون، وما المعايير أو الأدوات ذات الصلة. استخدمه لتقييم مدى توافق خبرتك واهتمامك مع متطلبات الدور قبل التقديم.',
  },
  {
    key: 'offers',
    title: 'ماذا نقدم',
    intro: 'تجمع هذه النقاط ما تقدّمه المنظمة مقابل عملك: الأجر والمزايا المادية، مرونة الدوام أو مكان العمل عند توفرها، التأمين أو الإجازات، التدريب والنمو، وأي دعم إضافي (معدات، ثقافة الفريق، حوافز). راجعها لمعرفة ما يمكن توقعه من الحزمة الكاملة للفرصة، مع العلم أن بعض البنود تخضع لسياسة صاحب العمل والعقد.',
  },
]

const messages = {
  apply: { title: 'تم تسجيل اهتمامك', text: 'تم تسجيل اهتمامك بهذه الوظيفة (عرض تجريبي).' },
  message: { title: 'مراسلة صاحب العمل', text: 'سيتم فتح مراسلة صاحب العمل قريبًا (عرض تجريبي).' },
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-card bg-white px-4 py-3 shadow-sm dark:border-border-dark dark:bg-input-dark">
      <i className={`fa-solid ${icon} shrink-0 text-lg text-button-title dark:text-button`} />
      <div className="min-w-0">
        <p className="text-xs font-bold text-button-hover dark:text-button">{label}</p>
        <p className="mt-0.5 text-sm font-black text-primaryHeading dark:text-dark-heading">{value}</p>
      </div>
    </div>
  )
}

function ProfileProgress({ percent = 5 }) {
  const dash = (264 * percent) / 100

  return (
    <aside className="space-y-4 rounded-2xl border border-card bg-surface p-5 text-center shadow-sm dark:border-border-dark dark:bg-input-dark">
      <p className="text-xs font-black text-primaryHeading dark:text-dark-heading">نسبة اكتمال السيرة</p>
      <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" className="stroke-card dark:stroke-border-dark" />
          <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${dash} 264`} className="stroke-button-hover dark:stroke-button" />
        </svg>
        <span className="relative text-lg font-black text-primaryHeading tabular-nums dark:text-dark-heading">{percent.toLocaleString('ar-EG')}٪</span>
      </div>
      <p className="text-xs leading-6 font-medium text-text-muted dark:text-text-muted-dark">أكمل سيرتك لتحصل على نتائج أفضل وتزيد فرص الوصول للوظيفة.</p>
      <Link to="/resume" className="inline-flex w-full items-center justify-center rounded-xl border border-card bg-white px-4 py-2.5 text-sm font-bold text-primaryHeading shadow-sm transition-all hover:scale-[1.02] active:scale-95 dark:border-border-dark dark:bg-surface-dark dark:text-button">
        أكمل سيرتك
      </Link>
    </aside>
  )
}

function JobDetails() {
  const { id } = useParams()
  const [jobs] = useState(getAllJobs)
  const job = jobs.find((j) => j.id === Number(id)) ?? jobs[0]
  const similar = jobs.filter((j) => j.id !== job.id)
  const [showAll, setShowAll] = useState(false)
  const [notice, setNotice] = useState(null)

  return (
    <PageShell title={job.title} className="space-y-8">
      <section className={`${panel} shadow-xl`}>
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="flex flex-col items-start gap-5 md:flex-row">
            <RoleIcon role={job.roleIcon} className="h-16 w-16" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="text-base font-medium text-text-muted dark:text-text-muted-dark">{job.company}</p>
                <VerifiedBadge verified={job.companyVerified} />
              </div>
              <h1 className="text-2xl leading-tight font-black text-primaryHeading sm:text-4xl dark:text-dark-heading">{job.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="button" onClick={() => setNotice(messages.apply)} className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-primaryHeading px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:scale-[1.02] active:scale-95 dark:bg-button dark:text-button-text-dark">
                  تقدم الآن
                </button>
                <button type="button" onClick={() => setNotice(messages.message)} className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-card bg-input px-6 py-3 text-sm font-bold text-primaryHeading shadow-sm transition-all hover:scale-[1.02] active:scale-95 dark:border-border-dark dark:bg-input-dark dark:text-dark-heading">
                  رسالة
                </button>
              </div>
              <p className="mt-4 text-base leading-8 font-medium text-text-muted dark:text-text-muted-dark">{truncate(job.overview, 120)}</p>
            </div>
          </div>
          <ProfileProgress />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <InfoItem icon="fa-briefcase" label="نوع الوظيفة" value={job.employmentType} />
        <InfoItem icon="fa-chart-simple" label="مستوى الخبرة" value={job.experience} />
        <InfoItem icon="fa-location-dot" label="الموقع" value={job.location} />
        <InfoItem icon="fa-sack-dollar" label="الراتب" value={job.salary} />
      </section>

      <section className={`space-y-8 ${panel}`}>
        <article className="space-y-2">
          <h2 className={heading}>نظرة عامة</h2>
          <p className={intro}>
            هنا يقدّم صاحب العمل ملخصًا للدور في سياق الفريق والشركة: ما أهمية الوظيفة، وما نوع الأشخاص الذين يبحث عنهم، ولماذا قد تكون الفرصة مناسبة لك. اقرأها كمدخل سريع قبل الانتقال إلى المهام التفصيلية في «الوصف الوظيفي».
          </p>
          <ExpandableText key={job.id} text={job.overview} max={900} className={body} />
        </article>

        {sections.map((section) => (
          <article key={section.key} className="space-y-2">
            <h2 className={heading}>{section.title}</h2>
            <p className={intro}>{section.intro}</p>
            <ul className={`list-inside list-disc space-y-3 pr-4 ${body}`}>
              {job[section.key].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className={`space-y-2 ${panel}`}>
        <h2 className={heading}>عن الشركة</h2>
        <ExpandableText key={job.id} text={job.aboutCompany} max={560} more="اقرأ المزيد" className={`break-words text-pretty ${body}`} />
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className={heading}>وظائف مشابهة</h2>
          {similar.length > similarLimit && (
            <button type="button" onClick={() => setShowAll(!showAll)} className="shrink-0 cursor-pointer text-sm font-bold text-button-hover hover:underline focus:outline-none dark:text-button">
              {showAll ? 'إظهار أقل' : 'المزيد'}
            </button>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(showAll ? similar : similar.slice(0, similarLimit)).map((j) => (
            <SimilarJobCard key={j.id} job={j} />
          ))}
        </div>
      </section>

      <Modal open={Boolean(notice)} onClose={() => setNotice(null)} title={notice?.title}>
        <p className="mb-6 text-text-muted dark:text-text-muted-dark">{notice?.text}</p>
        <button type="button" onClick={() => setNotice(null)} className="w-full cursor-pointer rounded-xl bg-primaryHeading py-3 font-bold text-white dark:bg-button dark:text-button-text-dark">
          حسناً
        </button>
      </Modal>
    </PageShell>
  )
}

export default JobDetails
