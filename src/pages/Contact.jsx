import { useState } from 'react'
import WavyHighlight from '../components/ui/WavyHighlight'
import { contactDetails, contactFields, floatingSocials } from '../data/contact'

const fieldClass = 'w-full rounded-2xl border border-card bg-input px-5 font-medium shadow-inner outline-none transition-all focus:border-button focus:ring-4 focus:ring-button/10 dark:border-border-dark dark:bg-input-dark dark:text-white'
const emptyForm = Object.fromEntries([...contactFields.map((f) => [f.name, '']), ['message', '']])

function Field({ field, value, onChange }) {
  return (
    <div className="space-y-2">
      <label htmlFor={field.name} className="text-sm font-black text-primaryHeading dark:text-button">
        {field.label}
      </label>
      <input id={field.name} name={field.name} type={field.type} required placeholder={field.placeholder} value={value} onChange={onChange} className={`h-14 ${fieldClass}`} />
    </div>
  )
}

function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm(emptyForm)
  }

  const [names, rest] = [contactFields.filter((f) => f.half), contactFields.filter((f) => !f.half)]

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-input px-4 pt-32 pb-20 font-primary transition-colors duration-500 sm:px-6 lg:px-8 dark:bg-bg-dark">
      <title>التواصل معنا | خطوة</title>
      <div className="pointer-events-none absolute top-0 left-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-button/10 blur-3xl dark:bg-button/5" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-12">
        <header className="space-y-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-button/20 bg-surface px-4 py-1.5 text-xs font-bold text-primaryHeading shadow-sm md:text-sm dark:border-button/40 dark:bg-card-dark dark:text-button">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-button opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-button" />
            </span>
            نحن هنا للاستماع إليك
          </div>
          <h1 className="text-4xl leading-tight font-black text-primaryHeading sm:text-5xl md:text-7xl dark:text-dark-heading">
            تواصل <WavyHighlight lineClassName="h-3 text-button/30">معنا</WavyHighlight>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed font-medium text-text-muted md:text-xl dark:text-text-muted-dark">
            سواء كان لديك استفسار مهني أو اقتراح لتطوير منصة <span className="font-bold text-primaryHeading italic dark:text-button">خطوة</span>، فريقنا جاهز للرد عليك.
          </p>
        </header>

        <div className="overflow-hidden rounded-[2.5rem] border border-card bg-surface shadow-2xl transition-all duration-500 md:rounded-[4rem] dark:border-border-dark dark:bg-surface-dark">
          <div className="grid grid-cols-1 md:grid-cols-[300px_1fr]">
            <aside className="relative isolate flex min-h-[26rem] flex-col overflow-visible bg-input p-6 pb-14 transition-colors duration-500 md:min-h-[28rem] md:pb-16 dark:bg-card-dark">
              {['-left-24 top-10 h-72 w-72', '-left-10 top-20 h-56 w-56', '-left-3 top-28 h-40 w-40'].map((ring) => (
                <div key={ring} className={`pointer-events-none absolute rounded-full border border-button/10 dark:border-button/5 ${ring}`} />
              ))}

              <nav aria-label="وسائل التواصل الاجتماعي" className="pointer-events-none absolute inset-0 z-0">
                {floatingSocials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className={social.className}>
                    <i className={`fa-brands ${social.icon}`} />
                  </a>
                ))}
              </nav>

              <ul className="relative z-10 mt-auto translate-y-6 space-y-3 pt-2 text-[10px] font-bold text-text-muted md:text-xs dark:text-text-muted-dark">
                {contactDetails.map((item) => (
                  <li key={item.text} className="group flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-button/10 text-button transition-colors group-hover:bg-button group-hover:text-white">
                      <i className={`fa-solid ${item.icon}`} />
                    </span>
                    {item.href ? <a href={item.href}>{item.text}</a> : <span>{item.text}</span>}
                  </li>
                ))}
              </ul>
            </aside>

            <div className="p-8 md:p-16">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {names.map((field) => (
                    <Field key={field.name} field={field} value={form[field.name]} onChange={update} />
                  ))}
                </div>
                {rest.map((field) => (
                  <Field key={field.name} field={field} value={form[field.name]} onChange={update} />
                ))}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-black text-primaryHeading dark:text-button">
                    الرسالة
                  </label>
                  <textarea id="message" name="message" rows={4} required placeholder="اكتب استفسارك هنا..." value={form.message} onChange={update} className={`resize-none p-5 ${fieldClass}`} />
                </div>
                <div className="pt-4">
                  <button type="submit" className="group flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-primaryHeading font-black text-white transition-all hover:shadow-button/20 active:scale-[0.98] dark:bg-button dark:text-button-text-dark">
                    إرسال الرسالة
                    <i className="fa-solid fa-paper-plane transition-transform group-hover:-translate-x-2" />
                  </button>
                </div>
                {sent && (
                  <p role="status" className="animate-fade-in rounded-2xl bg-button/10 p-4 text-center text-sm font-bold text-primaryHeading dark:text-button">
                    تم إرسال رسالتك بنجاح، سنرد عليك قريباً.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        <p className="text-center text-sm font-medium text-text-muted dark:text-text-muted-dark">ساعات العمل: الأحد - الخميس | 9:00 ص - 5:00 م</p>
      </div>
    </div>
  )
}

export default Contact
