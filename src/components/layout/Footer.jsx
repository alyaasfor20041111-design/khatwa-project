import { useState } from 'react'
import { footerColumns, legalLinks, quickContacts, socials } from '../../data/navigation'
import AppLink from '../ui/AppLink'
import Logo from '../ui/Logo'

const year = new Date().getFullYear()

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setJoined(true)
    setEmail('')
  }

  return (
    <div className="group relative">
      <div className="absolute inset-0 bg-button/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
      <form onSubmit={handleSubmit} className="relative rounded-[2.5rem] border border-button/20 bg-input p-8 shadow-2xl backdrop-blur-md dark:bg-bg-dark/40">
        <h3 className="mb-4 text-xl font-black text-primaryHeading dark:text-white">اشترك في النشرة المهنية</h3>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="بريدك الإلكتروني..."
            aria-label="البريد الإلكتروني"
            className="flex-1 rounded-2xl border border-button/10 bg-white px-6 py-4 text-sm transition-all focus:border-button focus:outline-none dark:bg-footer-dark dark:text-white"
          />
          <button type="submit" className="cursor-pointer rounded-2xl bg-button px-8 py-4 text-sm font-black text-button-text-dark transition-all hover:shadow-[0_10px_25px_rgba(33,234,200,0.4)] active:scale-95">
            انضم الآن
          </button>
        </div>
        <p role="status" className="mt-4 text-center text-[10px] font-bold tracking-widest text-text-muted dark:text-white/40">
          {joined ? 'تم الاشتراك بنجاح، أهلاً بك!' : 'لا نقوم بإرسال رسائل مزعجة إطلاقاً'}
        </p>
      </form>
    </div>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white font-primary transition-all duration-700 dark:bg-footer-dark">
      <div className="absolute top-0 left-1/2 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-button/50 to-transparent" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-button/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 pt-24 pb-16">
        <div className="grid items-center gap-16 border-b border-primaryHeading/5 pb-20 lg:grid-cols-2 dark:border-white/5">
          <div>
            <h2 className="mb-6 text-5xl leading-tight font-black text-primaryHeading md:text-6xl dark:text-white">
              انضم إلى مستقبل <br />
              <span className="relative inline-block text-button">
                التوظيف التقني
                <svg className="absolute -bottom-2 left-0 h-2 w-full text-button/30" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
            </h2>
            <p className="max-w-md text-lg font-medium text-text-muted opacity-80 dark:text-text-muted-dark">
              أكثر من 50,000 متخصص تقني يطورون مسارهم المهني عبر خطوة. هل أنت مستعد للخطوة القادمة؟
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="grid grid-cols-2 gap-12 py-20 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 space-y-8">
            <Logo className="w-32 dark:brightness-125" />
            <p className="text-sm leading-relaxed font-bold text-text-muted dark:text-text-muted-dark">
              منصة "خطوة" هي بوابتك الرقمية للوصول إلى الوظائف التقنية الأكثر طلباً في الخليج والوطن العربي. نحن نبني الجسور بين الموهبة والفرصة.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-primaryHeading/5 text-primaryHeading transition-all hover:bg-button hover:text-button-text-dark dark:bg-white/5 dark:text-white"
                >
                  <i className={`fa-brands ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-8 font-black text-primaryHeading dark:text-white">{column.title}</h4>
              <ul className="space-y-4 text-sm font-bold text-text-muted dark:text-text-muted-dark">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <AppLink to={link.to} className="transition-colors hover:text-button">
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-6">
            <h4 className="mb-8 font-black text-primaryHeading dark:text-white">تواصل سريع</h4>
            {quickContacts.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 rounded-2xl p-3 text-xs font-black transition-all hover:text-white ${c.className}`}>
                <i className={`fa-brands ${c.icon} text-lg`} /> {c.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-primaryHeading/5 pt-10 lg:flex-row dark:border-white/5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-button/10 px-3 py-1">
              <span className="h-2 w-2 animate-pulse rounded-full bg-button" />
              <span dir="ltr" className="text-[10px] font-black tracking-tighter text-button uppercase">Status: All Systems Operational</span>
            </div>
            <p dir="ltr" className="text-[11px] font-bold tracking-widest text-text-muted uppercase dark:text-white/30">© {year} KHOTWAH PLATFORM. MADE IN SAUDI ARABIA.</p>
          </div>

          <div className="flex gap-8 text-[11px] font-black tracking-widest text-text-muted uppercase dark:text-white/40">
            {legalLinks.map((link) => (
              <AppLink key={link.label} to={link.to} className="transition-colors hover:text-button">
                {link.label}
              </AppLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
