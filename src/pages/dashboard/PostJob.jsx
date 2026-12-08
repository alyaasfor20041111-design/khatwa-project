import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OutlinedField from '../../components/dashboard/OutlinedField'
import Panel from '../../components/dashboard/Panel'
import Alert from '../../components/ui/Alert'
import Toast from '../../components/ui/Toast'
import { useStoredState } from '../../hooks/useStoredState'
import { useToast } from '../../hooks/useToast'
import { publishJob } from '../../utils/publishedJobs'
import {
  DESCRIPTION_MAX,
  benefits,
  completionRequirements,
  countries,
  employmentTypes,
  experienceLevels,
  genders,
  jobCategories,
  languageLevels,
  newJob,
  orgLevels,
  sampleJob,
  skillLevels,
  softSkills,
  travelOptions,
} from '../../data/postJob'

const DRAFT_KEY = 'khattwa-post-job-draft'
const grid = 'grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2'

function FormSection({ title, icon, required, optional, hint, children }) {
  return (
    <Panel className="bg-white p-6 dark:bg-surface-dark">
      <div className={hint ? 'mb-6' : 'mb-8'}>
        <h2 className="flex items-center gap-2 font-bold text-primaryHeading dark:text-white">
          <i className={`fa-solid ${icon} text-sm text-button`} />
          <span className="text-base">{title}</span>
          {required && <span className="font-normal text-red-500">*</span>}
          {optional && <span className="mr-1 text-xs text-gray-400 dark:text-card/30">(اختياري)</span>}
        </h2>
        {hint && <p className="mt-1.5 text-xs font-bold text-gray-400 dark:text-card/40">{hint}</p>}
      </div>
      {children}
    </Panel>
  )
}

function Choice({ type = 'checkbox', label, ...props }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 rounded-xl border border-gray-100 bg-input/50 px-4 py-3.5 text-sm font-bold text-primaryHeading transition hover:border-button dark:border-card-dark dark:bg-input-dark/30 dark:text-card">
      <input type={type} className="h-4 w-4 shrink-0 cursor-pointer accent-button" {...props} />
      <span className="transition-colors group-hover:text-button">{label}</span>
    </label>
  )
}

function Chips({ items }) {
  if (!items.length) return null

  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item.label} className="inline-flex items-center gap-1 rounded-full border border-card bg-input px-3 py-1 text-xs font-bold text-primaryHeading md:text-sm dark:border-border-dark dark:bg-card-dark dark:text-button">
          {item.label}
          {item.onRemove && (
            <button type="button" onClick={item.onRemove} aria-label={`إزالة ${item.label}`} className="mr-1 cursor-pointer rounded-full p-0.5 hover:bg-card dark:hover:bg-input-dark">
              <i className="fa-solid fa-xmark text-[10px]" />
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

function PostJob() {
  const [draft, setForm] = useStoredState(DRAFT_KEY, sampleJob)
  const [alert, setAlert] = useState(null)
  const form = { ...sampleJob, ...draft }
  const [toast, setToast] = useToast(4200)
  const navigate = useNavigate()

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const toggle = (key, id) => setForm({ ...form, [key]: form[key].includes(id) ? form[key].filter((x) => x !== id) : [...form[key], id] })

  const checkGroup = (key, options, type = 'checkbox') =>
    options.map((o) =>
      type === 'checkbox' ? (
        <Choice key={o.id} label={o.label} checked={form[key].includes(o.id)} onChange={() => toggle(key, o.id)} />
      ) : (
        <Choice key={o.id} type="radio" name={key} label={o.label} checked={form[key] === o.id} onChange={() => setForm({ ...form, [key]: o.id })} />
      ),
    )

  const chipsFor = (key, options) => options.filter((o) => form[key].includes(o.id)).map((o) => ({ label: o.label, onRemove: () => toggle(key, o.id) }))

  const fail = (message) => setToast({ tone: 'error', message })

  const submit = (e) => {
    e.preventDefault()
    if (!form.jobTitle.trim()) return fail('أدخل المسمى الوظيفي.')
    if (!form.employment.length) return fail('اختر نوع التوظيف: خيار واحد على الأقل.')
    if (!form.experience) return fail('اختر الخبرة المطلوبة.')
    if (form.jobDescription.trim().length < 20) return fail('الوصف التفصيلي مطلوب (20 حرفًا على الأقل).')

    const id = publishJob(form)
    localStorage.removeItem(DRAFT_KEY)
    setToast({ message: 'تم نشر الوظيفة بنجاح. جاري الانتقال للإعلان…' })
    setTimeout(() => navigate(`/jobs/${id}`), 650)
  }

  const reset = () =>
    setAlert({
      tone: 'warning',
      title: 'بدء وظيفة جديدة؟',
      text: 'سيتم مسح الحقول الحالية.',
      confirm: 'نعم، ابدأ من جديد',
      cancel: 'إلغاء',
      onConfirm: () => {
        setForm(newJob)
        setToast({ tone: 'info', message: 'يمكنك الآن ملء نموذج وظيفة جديدة.' })
      },
    })

  const location = [form.locCity, form.locCountry].filter((x) => x.trim()).join(' / ')
  const conditionChips = [
    form.ageMin && { label: `من عمر ${form.ageMin}` },
    form.ageMax && { label: `حتى عمر ${form.ageMax}` },
    { label: genders.find((g) => g.id === form.gender)?.label },
  ].filter(Boolean)
  const salaryChips = [form.salaryDisplay && { label: 'عرض الراتب في بطاقة الوظيفة' }, form.salaryAmount && { label: `${form.salaryAmount} ر.س` }].filter(Boolean)

  return (
    <form onSubmit={submit} noValidate className="mt-2 w-full space-y-6 px-4 pt-4 sm:px-6 lg:px-8">
      <FormSection title="مقدمة الوظيفة" icon="fa-briefcase">
        <div className={grid}>
          <OutlinedField label="المسمى الوظيفي" required value={form.jobTitle} onChange={set('jobTitle')} />
          <OutlinedField as="select" label="تصنيف الوظيفة" required value={form.jobCategory} onChange={set('jobCategory')}>
            {jobCategories.map((c) => <option key={c} className="dark:bg-bg-dark">{c}</option>)}
          </OutlinedField>
          <OutlinedField label="قطاع المنشأة" optional placeholder="مثال: تقنية معلومات" value={form.sector} onChange={set('sector')} />
          <OutlinedField as="select" label="مستوى المنشأة" optional value={form.orgLevel} onChange={set('orgLevel')}>
            {orgLevels.map((l) => <option key={l} className="dark:bg-bg-dark">{l}</option>)}
          </OutlinedField>
        </div>
      </FormSection>

      <FormSection title="نوع التوظيف" icon="fa-business-time" required hint="مطلوب: اختر خيارًا واحدًا على الأقل (يمكن اختيار أكثر من نوع).">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{checkGroup('employment', employmentTypes)}</div>
        <Chips items={chipsFor('employment', employmentTypes)} />
      </FormSection>

      <FormSection title="موقع العمل" icon="fa-location-dot" optional>
        <div className={grid}>
          <OutlinedField as="select" label="الدولة / المنطقة" value={form.locCountry} onChange={set('locCountry')}>
            <option value="" className="dark:bg-bg-dark">اختر الدولة / المنطقة</option>
            {countries.map((c) => <option key={c} className="dark:bg-bg-dark">{c}</option>)}
          </OutlinedField>
          <OutlinedField label="المدينة" optional value={form.locCity} onChange={set('locCity')} />
        </div>
        <Chips items={location ? [{ label: location }] : []} />
      </FormSection>

      <FormSection title="الراتب والمزايا المالية" icon="fa-money-bill-wave" optional>
        <div className="max-w-md space-y-3">
          <OutlinedField label="الحد الأدنى للراتب (ر.س شهريًا)" optional type="number" min="0" placeholder="مثال: 8000" value={form.salaryAmount} onChange={set('salaryAmount')} />
          <p className="flex items-start gap-1.5 px-1 text-[11px] font-bold text-gray-400 dark:text-card/40">
            <i className="fa-solid fa-circle-info mt-0.5 text-xs text-button" />
            المبلغ بالريال السعودي شهريًا. الشفافية في الراتب تزيد من تقديم الطلبات.
          </p>
        </div>
        <div className="mt-6">
          <Choice label="عرض الراتب في بطاقة الوظيفة" checked={form.salaryDisplay} onChange={set('salaryDisplay')} />
        </div>
        <p className="mt-3 flex items-center gap-1.5 px-1 text-[11px] font-bold text-red-500 dark:text-red-400">
          <i className="fa-solid fa-fire text-xs" /> الوظائف التي تعرض راتبًا منصفًا تحصل عادةً على طلبات أكثر.
        </p>
        <Chips items={salaryChips} />
      </FormSection>

      <FormSection title="مزايا تفضيلية" icon="fa-gift" optional hint="حدّد المزايا التي تنطبق على هذه الوظيفة.">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{checkGroup('benefits', benefits)}</div>
        <Chips items={chipsFor('benefits', benefits)} />
      </FormSection>

      <FormSection title="شروط التنفيذ" icon="fa-user-shield" optional>
        <div className={grid}>
          <OutlinedField label="الحد الأدنى للعمر" type="number" min="18" value={form.ageMin} onChange={set('ageMin')} />
          <OutlinedField label="الحد الأعلى للعمر" optional type="number" min="18" placeholder="مثال: 45" value={form.ageMax} onChange={set('ageMax')} />
        </div>
        <fieldset className="mt-6">
          <legend className="text-xs font-bold text-primaryHeading dark:text-white">
            الجنس <span className="font-normal text-gray-400 dark:text-card/40">(مطلوب — اختر أحد الخيارات)</span>
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">{checkGroup('gender', genders, 'radio')}</div>
        </fieldset>
        <Chips items={conditionChips} />
      </FormSection>

      <FormSection title="الخبرة المطلوبة" icon="fa-graduation-cap" required hint="مطلوب: اختر مستوى الخبرة المناسب لهذه الوظيفة.">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{checkGroup('experience', experienceLevels, 'radio')}</div>
      </FormSection>

      <FormSection title="متطلبات الإكمال" icon="fa-circle-check" optional hint="فعّل ما ينطبق على عملية التوظيف أو التعليم.">
        <div className="flex flex-col gap-3">{checkGroup('completion', completionRequirements)}</div>
        <div className="mt-8 border-t border-gray-100 pt-6 dark:border-card-dark/40">
          <p className="mb-6 flex items-center gap-1.5 text-xs font-bold text-gray-400 dark:text-card/40">
            <i className="fa-solid fa-book-bookmark text-xs text-button/70" /> التعليم والتخصص
          </p>
          <div className={grid}>
            <OutlinedField label="مجال الدراسة" optional placeholder="مثال: UI/UX" value={form.fieldStudy} onChange={set('fieldStudy')} />
            <OutlinedField label="المستوى التعليمي" optional placeholder="مثال: تقنية معلومات، بكالوريوس" value={form.fieldEducation} onChange={set('fieldEducation')} />
          </div>
        </div>
      </FormSection>

      <FormSection title="المهارات واللغات" icon="fa-laptop-code" optional>
        <div className={grid}>
          <OutlinedField label="اللغة" placeholder="مثال: العربية" value={form.language} onChange={set('language')} />
          <OutlinedField as="select" label="مستوى الإتقان" value={form.languageLevel} onChange={set('languageLevel')}>
            {languageLevels.map((l) => <option key={l} className="dark:bg-bg-dark">{l}</option>)}
          </OutlinedField>
          <OutlinedField label="أداة أو مهارة" placeholder="Figma، Adobe…" value={form.skill} onChange={set('skill')} />
          <OutlinedField as="select" label="مستوى المهارة" value={form.skillLevel} onChange={set('skillLevel')}>
            {skillLevels.map((l) => <option key={l} className="dark:bg-bg-dark">{l}</option>)}
          </OutlinedField>
        </div>
        <fieldset className="mt-8 border-t border-gray-100 pt-6 dark:border-card-dark/40">
          <legend className="sr-only">مهارات تواصل</legend>
          <p className="mb-4 text-xs font-bold text-primaryHeading dark:text-white">
            مهارات تواصل <span className="font-normal text-gray-400 dark:text-card/40">(اختياري)</span>
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{checkGroup('softSkills', softSkills)}</div>
        </fieldset>
      </FormSection>

      <FormSection title="وصف الوظيفة والعمل" icon="fa-file-signature">
        <div className={grid}>
          <OutlinedField label="ساعات وأيام العمل" optional placeholder="مثال: الأحد–الخميس 9–5" value={form.workHours} onChange={set('workHours')} />
          <OutlinedField as="select" label="السفر المطلوب" optional value={form.travel} onChange={set('travel')}>
            {travelOptions.map((t) => <option key={t} className="dark:bg-bg-dark">{t}</option>)}
          </OutlinedField>
        </div>
        <div className="mt-8">
          <OutlinedField as="textarea" label="الوصف التفصيلي" required rows="6" maxLength={DESCRIPTION_MAX} placeholder="صف المهام والفريق والمعايير…" value={form.jobDescription} onChange={set('jobDescription')} className="resize-y" />
          <p className="mt-1 text-left text-[11px] font-bold text-gray-400 dark:text-card/30" dir="ltr">
            {form.jobDescription.length}/{DESCRIPTION_MAX}
          </p>
        </div>
      </FormSection>

      <div className="my-12 flex flex-wrap justify-center gap-3">
        <button type="submit" className="inline-flex min-w-[14rem] cursor-pointer items-center justify-center gap-2 rounded-xl bg-button px-8 py-3.5 text-sm font-bold text-button-text-dark shadow-lg transition hover:bg-button-hover">
          <i className="fa-solid fa-paper-plane text-xs" /> نشر الوظيفة
        </button>
        <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-100 bg-input px-6 py-3.5 text-sm font-bold text-gray-500 transition hover:text-button dark:border-card-dark dark:bg-input-dark dark:text-button">
          <i className="fa-solid fa-plus" /> وظيفة جديدة
        </button>
      </div>

      <Alert alert={alert} onClose={() => setAlert(null)} />
      <Toast toast={toast} />
    </form>
  )
}

export default PostJob
