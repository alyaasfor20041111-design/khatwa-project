import { useState } from 'react'
import Accordion from '../components/ui/Accordion'
import PlanCard from './pricing/PlanCard'
import ReviewCard from '../components/cards/ReviewCard'
import { billingPeriods, plans, pricingFaqs, reviews } from '../data/pricing'

const section = 'bg-input font-primary transition-colors duration-500 dark:bg-bg-dark'

function Pricing() {
  const [period, setPeriod] = useState('monthly')

  return (
    <>
      <title>الأسعار | خطوة</title>

      <section className={`py-16 md:py-24 ${section}`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 space-y-4 text-center">
            <h1 className="text-4xl leading-tight font-black text-primaryHeading sm:text-5xl md:text-7xl dark:text-dark-heading">
              لوحات <span className="text-button">التوظيف التقني</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg font-medium text-text-muted opacity-80 md:text-xl dark:text-text-muted-dark">خطط مرنة مصممة خصيصاً لاحتياجات التوظيف الخاصة بك</p>
          </div>

          <div className="my-12 flex w-full items-center justify-center">
            <div role="tablist" className="inline-flex rounded-2xl border border-card bg-surface p-1.5 shadow-sm dark:border-border-dark dark:bg-card-dark">
              {billingPeriods.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={period === p.id}
                  onClick={() => setPeriod(p.id)}
                  className={`cursor-pointer rounded-xl px-8 py-3 text-lg font-black transition-all duration-300 ${period === p.id ? 'bg-button text-white shadow-lg' : 'text-gray-500 dark:text-gray-400'}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div key={period} className="mt-8 grid animate-fade-in grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {plans[period].map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <section className={`py-12 md:py-24 ${section}`}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-12 space-y-3 text-center">
            <h2 className="text-3xl leading-tight font-black text-primaryHeading md:text-5xl dark:text-dark-heading">الأسئلة الشائعة حول الأسعار</h2>
            <p className="text-base font-medium text-text-muted opacity-80 md:text-xl dark:text-text-muted-dark">كل ما تحتاج إلى معرفته حول خططنا، والمدفوعات، والسياسات.</p>
          </div>
          <Accordion items={pricingFaqs} />
        </div>
      </section>

      <section className={`overflow-hidden py-16 md:py-24 ${section}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 space-y-4 text-center">
            <h2 className="text-3xl leading-tight font-black text-primaryHeading md:text-5xl dark:text-dark-heading">ماذا يقول عملائنا؟</h2>
            <div className="mx-auto h-1.5 w-24 rounded-full bg-button" />
          </div>
          <div className="grid grid-cols-1 items-stretch justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Pricing
