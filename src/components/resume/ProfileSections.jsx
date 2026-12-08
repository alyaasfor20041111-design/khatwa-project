import { useState } from 'react'
import { degrees, personalChoices, personalFields } from '../../data/resume'
import EditActions from '../dashboard/EditActions'
import OutlinedField from '../dashboard/OutlinedField'
import ResumeSection from './ResumeSection'

const boxClass = 'rounded-xl border border-gray-100 bg-gray-50/40 p-5 dark:border-card-dark dark:bg-input-dark'
const period = (start, end) => `من ${start || '...'} إلى ${end || 'الآن'}`

function RadioGroup({ label, name, options, value, onChange }) {
  return (
    <fieldset className="space-y-3 p-1">
      <legend className="mb-3 text-[12px] font-bold text-primaryHeading dark:text-white">{label}</legend>
      <div className="flex flex-wrap gap-6">
        {options.map((option) => (
          <label key={option} className="group flex cursor-pointer items-center gap-2">
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} className="h-4 w-4 cursor-pointer accent-button" />
            <span className="text-xs font-bold text-gray-500 transition-colors group-hover:text-button dark:text-card/60">{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function PersonalSection({ value, defaults, onSave, notify }) {
  const [draft, setDraft] = useState(null)
  const set = (key, v) => setDraft({ ...draft, [key]: v })

  const save = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, v.trim()]))
    if (Object.values(data).some((v) => !v)) return notify({ tone: 'warning', title: 'تنبيه', text: 'يرجى إكمال كتابة كامل المعلومات الشخصية قبل الحفظ', confirm: 'مفهوم' })
    onSave(data)
    setDraft(null)
    notify({ title: 'تم الحفظ!', text: 'تم تحديث معلوماتك الشخصية بنجاح' })
  }

  const form = draft && (
    <form onSubmit={save} noValidate className="space-y-8">
      <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
        {personalFields.map((f) => (
          <OutlinedField key={f.key} label={f.label} type={f.type ?? 'text'} value={draft[f.key]} onChange={(e) => set(f.key, e.target.value)} />
        ))}
        {personalChoices.map((c) => (
          <RadioGroup key={c.key} label={c.label} name={c.key} options={c.options} value={draft[c.key]} onChange={(v) => set(c.key, v)} />
        ))}
      </div>
      <EditActions saveLabel="حفظ البيانات" onCancel={() => setDraft(null)} divided />
    </form>
  )

  const fields = [...personalFields, ...personalChoices]

  return (
    <ResumeSection
      title="المعلومات الشخصية"
      icon="fa-address-card"
      emptyText="أضف معلوماتك الشخصية الأساسية"
      addLabel="إضافة المعلومات"
      hasData={Boolean(value)}
      editing={Boolean(draft)}
      onEdit={() => setDraft({ ...defaults, ...value })}
      form={form}
    >
      <dl className="grid grid-cols-1 gap-x-12 gap-y-10 px-2 md:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key}>
            <dt className="mb-1 text-[11px] font-bold text-gray-400 dark:text-card/40">{f.label}</dt>
            <dd className="text-sm font-bold text-primaryHeading dark:text-card">{value?.[f.key]}</dd>
          </div>
        ))}
      </dl>
    </ResumeSection>
  )
}

export function BioSection({ value, onSave, max = 512 }) {
  const [draft, setDraft] = useState(null)

  const save = (e) => {
    e.preventDefault()
    onSave(draft.trim())
    setDraft(null)
  }

  const form = draft !== null && (
    <form onSubmit={save} className="space-y-4">
      <OutlinedField as="textarea" label="تحدث عن نفسك" placeholder="اكتب شيئاً عنك..." rows="5" maxLength={max} value={draft} onChange={(e) => setDraft(e.target.value)} className="resize-none" autoFocus />
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-gray-300 dark:text-card/20">
          {draft.length} / {max}
        </span>
        <EditActions saveLabel="حفظ النبذة" onCancel={() => setDraft(null)} />
      </div>
    </form>
  )

  return (
    <ResumeSection title="نبذة عني" icon="fa-user" emptyText="أضف شيئاً عن نفسك" addLabel="إضافة نبذة" hasData={Boolean(value)} editing={draft !== null} onEdit={() => setDraft(value)} form={form}>
      <p className={`${boxClass} text-sm leading-relaxed font-bold whitespace-pre-line text-gray-600 dark:text-card/80`}>{value}</p>
    </ResumeSection>
  )
}

export function ExperienceSection({ value, onSave, notify }) {
  const [draft, setDraft] = useState(null)
  const set = (key) => (e) => setDraft({ ...draft, [key]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    if (!draft.title.trim() || !draft.company.trim()) return notify({ tone: 'warning', title: 'تنبيه', text: 'يرجى ملء المسمى الوظيفي واسم الشركة على الأقل', confirm: 'مفهوم' })
    onSave({ ...draft, title: draft.title.trim(), company: draft.company.trim(), desc: draft.desc.trim() })
    setDraft(null)
    notify({ title: 'تم الحفظ!', text: 'تم تحديث خبراتك العملية بنجاح' })
  }

  const form = draft && (
    <form onSubmit={save} className="space-y-6">
      <OutlinedField label="المسمى الوظيفي" placeholder="مثلاً: مصمم واجهات" value={draft.title} onChange={set('title')} />
      <OutlinedField label="اسم الشركة" placeholder="مثلاً: مايكروسوفت" value={draft.company} onChange={set('company')} />
      <div className="grid grid-cols-2 gap-4">
        <OutlinedField label="تاريخ البدء" type="date" value={draft.start} onChange={set('start')} className="dark:[color-scheme:dark]" />
        <OutlinedField label="تاريخ الانتهاء" type="date" value={draft.end} onChange={set('end')} className="dark:[color-scheme:dark]" />
      </div>
      <OutlinedField as="textarea" label="الوصف" rows="4" placeholder="تحدث عن إنجازاتك..." value={draft.desc} onChange={set('desc')} className="resize-none" />
      <EditActions saveLabel="حفظ الخبرة" onCancel={() => setDraft(null)} />
    </form>
  )

  return (
    <ResumeSection
      title="الخبرة العمليّة"
      icon="fa-briefcase"
      emptyText="أضف خبراتك المهنية السابقة"
      addLabel="إضافة خبرة"
      hasData={Boolean(value)}
      editing={Boolean(draft)}
      onEdit={() => setDraft(value ?? { title: '', company: '', start: '', end: '', desc: '' })}
      form={form}
    >
      <div className={`${boxClass} flex flex-col gap-1`}>
        <h4 className="text-sm font-bold text-primaryHeading dark:text-white">{value?.title}</h4>
        <p className="text-xs font-bold text-gray-500 dark:text-card/60">
          {value?.company} _ {period(value?.start, value?.end)}
        </p>
        {value?.desc && <p className="mt-2 text-xs leading-relaxed text-gray-400 dark:text-card/40">{value.desc}</p>}
      </div>
    </ResumeSection>
  )
}

export function EducationSection({ value, onSave, notify }) {
  const [draft, setDraft] = useState(null)
  const set = (key) => (e) => setDraft({ ...draft, [key]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    if (!draft.field.trim() || !draft.uni.trim()) return notify({ tone: 'warning', title: 'تنبيه', text: 'يرجى ملء الحقول المطلوبة (الجامعة والتخصص)', confirm: 'مفهوم' })
    onSave({ ...draft, field: draft.field.trim(), uni: draft.uni.trim() })
    setDraft(null)
    notify({ title: 'تم الحفظ!', text: 'تم تحديث مؤهلاتك العلمية بنجاح' })
  }

  const form = draft && (
    <form onSubmit={save} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <OutlinedField label="مجال الدراسة" placeholder="مثلاً: هندسة برمجيات" value={draft.field} onChange={set('field')} />
        <OutlinedField label="اسم الجامعة" placeholder="مثلاً: جامعة الملك سعود" value={draft.uni} onChange={set('uni')} />
      </div>
      <RadioGroup label="الدرجة العلمية" name="degree" options={degrees} value={draft.degree} onChange={(degree) => setDraft({ ...draft, degree })} />
      <div className="grid grid-cols-2 gap-4">
        <OutlinedField label="تاريخ البدء" type="date" value={draft.start} onChange={set('start')} className="dark:[color-scheme:dark]" />
        <OutlinedField label="تاريخ التخرج" type="date" value={draft.end} onChange={set('end')} className="dark:[color-scheme:dark]" />
      </div>
      <EditActions saveLabel="حفظ التعليم" onCancel={() => setDraft(null)} />
    </form>
  )

  return (
    <ResumeSection
      title="التعليم"
      icon="fa-graduation-cap"
      emptyText="أضف مؤهلاتك العلمية"
      addLabel="إضافة تعليم"
      hasData={Boolean(value)}
      editing={Boolean(draft)}
      onEdit={() => setDraft(value ?? { field: '', uni: '', degree: 'بكالوريوس', start: '', end: '' })}
      form={form}
    >
      <div className={`${boxClass} flex flex-col gap-1`}>
        <h4 className="text-sm font-bold text-primaryHeading dark:text-white">
          {value?.degree} في {value?.field}
        </h4>
        <p className="text-xs font-bold text-gray-500 dark:text-card/60">
          {value?.uni} _ {period(value?.start, value?.end)}
        </p>
      </div>
    </ResumeSection>
  )
}
