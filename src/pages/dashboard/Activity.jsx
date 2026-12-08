import { useState } from 'react'
import RatingModal from '../../components/dashboard/RatingModal'
import Toast from '../../components/ui/Toast'
import { useToast } from '../../hooks/useToast'
import { activityItems, activityTabs, statusFilters, statusStyles, timelineSteps } from '../../data/activity'

const RATED_KEY = 'khattwa-rated'

function Timeline() {
  return (
    <div className="space-y-3 border-t border-gray-50 p-5 dark:border-card-dark dark:bg-nav-dark">
      {timelineSteps.map((step) => (
        <div key={step.title} className="flex items-center gap-4">
          <i className={`${step.icon} text-sm`} />
          <div className={`flex flex-1 flex-col gap-1 rounded-xl border-r-4 bg-white p-3 dark:bg-input-dark ${step.accent}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-800 dark:text-white">{step.title}</span>
              <span className="text-[10px] text-gray-400">{step.time}</span>
            </div>
            {step.note && <p className="text-[10px] text-gray-500 dark:text-gray-300">{step.note}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}

function ActivityCard({ item }) {
  const [open, setOpen] = useState(false)

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition-all dark:border-card-dark dark:bg-input-dark/50">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={item.timeline ? open : undefined}
        className="flex w-full cursor-pointer items-center justify-between p-5 text-right"
      >
        <span className="flex items-center gap-5">
          <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm dark:border-card-dark dark:bg-input-dark">
            <img src={item.img} alt={item.company} loading="lazy" className="h-full w-full object-cover transition-all duration-300 group-hover:scale-110" />
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-[11px] font-bold tracking-wider text-gray-400 dark:text-gray-500">{item.company}</span>
            <span className="text-base font-bold text-gray-800 dark:text-white">{item.role}</span>
            <span className="mt-1">
              <span className={`rounded-lg border px-3 py-1 text-[10px] font-bold ${statusStyles[item.status]}`}>{item.status}</span>
            </span>
          </span>
        </span>
        <i className={`fa-solid fa-chevron-down text-sm text-gray-300 transition-transform duration-300 group-hover:text-gray-500 dark:text-card-dark dark:group-hover:text-gray-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && item.timeline && <Timeline />}
    </article>
  )
}

function Activity() {
  const [tab, setTab] = useState('apply-status')
  const [status, setStatus] = useState('الكل')
  const [order, setOrder] = useState('newest')
  const [rateOpen, setRateOpen] = useState(() => !sessionStorage.getItem(RATED_KEY))
  const [toast, setToast] = useToast()

  const closeRating = () => {
    sessionStorage.setItem(RATED_KEY, '1')
    setRateOpen(false)
  }

  const submitRating = () => {
    closeRating()
    setToast({ title: 'شكراً لك!', message: 'لقد تم استلام تعليقك اللطيف بنجاح ✨' })
  }

  const switchTab = (id) => {
    setTab(id)
    setStatus('الكل')
  }

  const items = activityItems[tab]
    .filter((item) => status === 'الكل' || item.status === status)
    .toSorted((a, b) => (order === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)))

  return (
    <div className="w-full max-w-full space-y-6 overflow-hidden p-4 md:space-y-8 md:p-10">
      <div className="no-scrollbar flex items-center gap-4 overflow-x-auto scroll-smooth border-b border-gray-100 md:gap-8 dark:border-card-dark/30" role="tablist">
        {activityTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => switchTab(t.id)}
            className={`group relative flex shrink-0 cursor-pointer flex-col items-center gap-1 py-3 text-[10px] font-bold whitespace-nowrap transition-all duration-200 after:absolute after:right-0 after:bottom-0 after:h-0.5 after:bg-button after:transition-all after:duration-300 hover:text-button-hover sm:text-xs md:flex-row md:gap-2 md:py-4 md:text-sm ${
              tab === t.id ? 'text-primaryHeading after:w-full dark:text-white' : 'text-gray-400 after:w-0 dark:text-card/40'
            }`}
          >
            <i className={`fa-solid ${t.icon} mb-1 text-lg transition-transform duration-200 group-hover:-translate-y-0.5 md:mb-0 md:text-xl`} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {tab === 'apply-status' && (
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-1 sm:w-auto sm:pb-0">
              {statusFilters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatus(s)}
                  aria-pressed={status === s}
                  className={`shrink-0 cursor-pointer rounded-xl px-3 py-2 text-[10px] font-bold transition-all md:px-4 md:text-xs ${
                    status === s ? 'bg-button text-white dark:text-button-text-dark' : 'border border-gray-100 bg-white text-gray-500 hover:border-button dark:border-card-dark dark:bg-input-dark dark:text-card/60'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <label className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
              <span className="text-[10px] font-bold whitespace-nowrap text-gray-400 md:text-[11px]">ترتيب حسب:</span>
              <select
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="cursor-pointer rounded-lg border border-gray-100 bg-white p-1.5 text-[11px] text-gray-600 outline-none focus:border-button focus:ring-button dark:border-card-dark dark:bg-input-dark dark:text-card"
              >
                <option value="newest">الأحدث</option>
                <option value="oldest">الأقدم</option>
              </select>
            </label>
          </div>
        )}

        <div className="grid w-full grid-cols-1 gap-4">
          {items.length ? items.map((item) => <ActivityCard key={item.id} item={item} />) : <p className="py-10 text-center font-bold text-gray-400">لا توجد بيانات متاحة حالياً</p>}
        </div>
      </div>

      <RatingModal open={rateOpen} onClose={closeRating} onSubmit={submitRating} />
      <Toast toast={toast} />
    </div>
  )
}

export default Activity
