import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import FloatingInput from '../components/ui/FloatingInput'
import Modal from '../components/ui/Modal'
import { defaultPlan, paymentMethods, planPerks } from '../data/checkout'

const emptyForm = { email: '', password: '', confirm: '', firstName: '', lastName: '' }

function Checkout() {
  const { state } = useLocation()
  const plan = state ?? defaultPlan
  const [method, setMethod] = useState(paymentMethods[0].id)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return setError('كلمتا المرور غير متطابقتين')
    setError('')
    setDone(true)
    setForm(emptyForm)
  }

  return (
    <PageShell title="عملية الدفع" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <div className="flex justify-start pr-4">
        <Link to="/pricing" className="group flex items-center gap-3 text-xl font-bold text-primaryHeading transition-all dark:text-button">
          <i className="fa-solid fa-angles-right text-xl transition-transform group-hover:translate-x-1" />
          الرجوع للخلف
        </Link>
      </div>

      <header className="space-y-4 py-8 text-center">
        <h1 className="text-3xl leading-tight font-black text-primaryHeading md:text-5xl dark:text-dark-heading">عمليات الدفع</h1>
        <p className="text-lg font-medium text-text-muted opacity-80 md:text-xl dark:text-text-muted-dark">أتمم عملية الشراء بأمان وسهولة</p>
      </header>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <div className="w-full rounded-[2.5rem] border border-card bg-surface p-8 shadow-sm transition-all duration-500 md:p-10 dark:border-border-dark dark:bg-surface-dark">
          <div role="radiogroup" aria-label="طريقة الدفع" className="no-scrollbar mb-10 flex snap-x flex-wrap justify-start gap-3 overflow-x-auto md:flex-nowrap md:gap-4">
            {paymentMethods.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={method === m.id}
                onClick={() => setMethod(m.id)}
                className={`flex min-w-[140px] flex-1 cursor-pointer snap-center items-center justify-center gap-3 rounded-2xl border bg-input px-6 py-3 font-bold whitespace-nowrap text-primaryHeading transition-all md:min-w-0 md:justify-start dark:bg-input-dark dark:text-white ${
                  method === m.id ? 'border-button' : 'border-button/10 hover:border-button/40'
                }`}
              >
                <span className="text-sm md:text-base">{m.label}</span>
                <i className={`fa-brands ${m.icon} text-lg text-button`} />
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <FloatingInput id="email" label="الايميل" type="email" value={form.email} onChange={update} />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <FloatingInput id="password" label="كلمة المرور" type="password" value={form.password} onChange={update} />
              <FloatingInput id="confirm" label="تأكيد كلمة المرور" type="password" value={form.confirm} onChange={update} error={error} />
            </div>
            <div className="grid grid-cols-2 gap-8">
              <FloatingInput id="firstName" label="الاسم الأول" value={form.firstName} onChange={update} />
              <FloatingInput id="lastName" label="الاسم الثاني" value={form.lastName} onChange={update} />
            </div>
            <button type="submit" className="mt-6 w-full cursor-pointer rounded-2xl bg-primaryHeading py-4 text-xl font-black text-white shadow-xl shadow-button/10 transition-all hover:scale-[1.02] active:scale-[0.98] dark:bg-button dark:text-button-text-dark">
              ارسال البيانات
            </button>
          </form>
        </div>

        <div className="flex w-full justify-center lg:justify-end">
          <div className="group relative w-full max-w-sm rounded-[2.5rem] border border-card bg-surface p-8 shadow-xl transition-all duration-500 hover:border-button/40 dark:border-border-dark dark:bg-card-dark">
            <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2">
              <div className="rounded-full bg-button px-6 py-2 text-xs font-black text-white shadow-lg dark:text-button-text-dark">الأكثر اختياراً</div>
            </div>
            <h2 className="mb-4 pt-4 text-2xl font-black text-primaryHeading dark:text-dark-heading">{plan.plan}</h2>
            <div className="flex items-baseline text-primaryHeading dark:text-white">
              <span className="text-6xl font-black tracking-tight text-button">{plan.price}</span>
              <span className="ms-2 font-bold text-text-muted dark:text-text-muted-dark">{plan.period}</span>
            </div>
            <ul className="my-10 grid grid-cols-1 gap-y-5">
              {planPerks.map((perk) => (
                <li key={perk} className="group/item flex items-center gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-button/10 text-button transition-transform group-hover/item:scale-110">
                    <i className="fa-solid fa-check text-xs" />
                  </span>
                  <span className="text-sm font-bold text-primaryHeading md:text-base dark:text-white/80">{perk}</span>
                </li>
              ))}
            </ul>
            <Link to="/pricing" className="block w-full rounded-2xl bg-button py-4 text-center text-xl font-black text-white shadow-lg transition-all hover:opacity-90 hover:shadow-button/30 dark:text-button-text-dark">
              تغيير الباقة
            </Link>
          </div>
        </div>
      </div>

      <Modal open={done} onClose={() => setDone(false)} title="تمت العملية بنجاح">
        <div className="text-center">
          <div className="mb-4 text-5xl">✔️</div>
          <p className="mb-6 text-text-muted dark:text-white/60">لقد تم استلام طلبك بنجاح</p>
          <button type="button" onClick={() => setDone(false)} className="w-full cursor-pointer rounded-lg bg-button-title px-8 py-2.5 font-bold text-white transition hover:opacity-90">
            موافق
          </button>
        </div>
      </Modal>
    </PageShell>
  )
}

export default Checkout
