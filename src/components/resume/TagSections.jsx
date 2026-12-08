import { useState } from 'react'
import { benefitOptions, contractTypes, seniorityLevels } from '../../data/resume'
import { linkIcon, linkName, normalizeUrl } from '../../utils/links'
import EditActions from '../dashboard/EditActions'
import OutlinedField from '../dashboard/OutlinedField'
import TagList from '../dashboard/TagList'
import ResumeSection from './ResumeSection'

const onEnter = (handler) => (e) => {
  if (e.key !== 'Enter') return
  e.preventDefault()
  handler()
}

const without = (list, index) => list.filter((_, i) => i !== index)
const toTags = (list) => list.map((label) => ({ label }))

function useListDraft(value, onSave) {
  const [draft, setDraft] = useState(null)

  const save = (e) => {
    e.preventDefault()
    onSave(draft)
    setDraft(null)
  }

  return { draft, setDraft, editing: draft !== null, edit: () => setDraft(value), cancel: () => setDraft(null), save }
}

function TextTagSection({ value, onSave, title, icon, emptyText, addLabel, inputLabel, saveLabel, placeholder, normalize = (v) => v, toTag }) {
  const list = useListDraft(value, onSave)
  const [text, setText] = useState('')

  const add = () => {
    const item = text.trim() && normalize(text.trim())
    if (item && !list.draft.includes(item)) list.setDraft([...list.draft, item])
    setText('')
  }

  const form = list.editing && (
    <form onSubmit={list.save} className="space-y-4">
      <OutlinedField label={inputLabel} placeholder={placeholder} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onEnter(add)} autoFocus />
      <TagList items={list.draft.map(toTag)} onRemove={(i) => list.setDraft(without(list.draft, i))} />
      <EditActions saveLabel={saveLabel} onCancel={list.cancel} divided />
    </form>
  )

  return (
    <ResumeSection title={title} icon={icon} emptyText={emptyText} addLabel={addLabel} hasData={value.length > 0} editing={list.editing} onEdit={list.edit} form={form}>
      <TagList items={value.map(toTag)} />
    </ResumeSection>
  )
}

export function SkillsSection(props) {
  return (
    <TextTagSection
      {...props}
      title="المهارات المهنية"
      icon="fa-gear"
      emptyText="أضف مهاراتك التقنية والشخصية"
      addLabel="إضافة مهارة"
      inputLabel="مهاراتك (اكتب المهارة واضغط Enter)"
      placeholder="مثلاً: UI/UX, Flutter, Python..."
      saveLabel="حفظ المهارات"
      toTag={(label) => ({ label })}
    />
  )
}

export function LinksSection(props) {
  return (
    <TextTagSection
      {...props}
      title="الروابط"
      icon="fa-link"
      emptyText="أضف روابط أعمالك وحساباتك الاجتماعية"
      addLabel="إضافة رابط"
      inputLabel="الصق الرابط ثم اضغط Enter"
      placeholder="مثلاً: drive.google.com/..."
      saveLabel="حفظ الروابط"
      normalize={normalizeUrl}
      toTag={(url) => ({ key: url, label: linkName(url), icon: linkIcon(url), href: url })}
    />
  )
}

export function LanguagesSection({ value, onSave }) {
  const list = useListDraft(value, onSave)
  const [lang, setLang] = useState({ name: '', level: '' })
  const toTag = (l) => ({ label: `${l.name}/${l.level}` })

  const add = () => {
    const name = lang.name.trim()
    if (name && !list.draft.some((l) => l.name.toLowerCase() === name.toLowerCase())) list.setDraft([...list.draft, { name, level: lang.level.trim() || 'مبتدئ' }])
    setLang({ name: '', level: '' })
  }

  const form = list.editing && (
    <form onSubmit={list.save} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <OutlinedField label="اسم اللغة" placeholder="مثلاً: العربية" value={lang.name} onChange={(e) => setLang({ ...lang, name: e.target.value })} onKeyDown={onEnter(add)} autoFocus />
        <OutlinedField label="مستوى الإتقان" placeholder="مثلاً: مبتدئ، طلق.." value={lang.level} onChange={(e) => setLang({ ...lang, level: e.target.value })} onKeyDown={onEnter(add)} />
      </div>
      <TagList items={list.draft.map(toTag)} onRemove={(i) => list.setDraft(without(list.draft, i))} />
      <EditActions saveLabel="حفظ اللغات" onCancel={list.cancel} divided />
    </form>
  )

  return (
    <ResumeSection title="اللغات" icon="fa-globe" emptyText="أضف اللغات التي تتقنها" addLabel="إضافة لغة" hasData={value.length > 0} editing={list.editing} onEdit={list.edit} form={form}>
      <TagList items={value.map(toTag)} />
    </ResumeSection>
  )
}

function CheckList({ title, options, selected, onToggle }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-bold text-primaryHeading dark:text-white">{title}</legend>
      <div className="space-y-2">
        {options.map((option) => (
          <label key={option.value ?? option} className="flex cursor-pointer items-center gap-2 text-xs font-bold text-gray-500 transition-colors hover:text-button dark:text-card/60">
            <input type="checkbox" checked={selected.includes(option.value ?? option)} onChange={() => onToggle(option.value ?? option)} className="h-4 w-4 cursor-pointer rounded accent-button" />
            {option.label ?? option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const toggleIn = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item])

export function PreferencesSection({ value, onSave }) {
  const list = useListDraft(value, onSave)
  const [entry, setEntry] = useState({ category: '', salary: '' })
  const all = (prefs) => [...prefs.categories, ...prefs.contracts, ...prefs.seniority]

  const add = () => {
    const category = entry.category.trim()
    const salary = entry.salary.trim()
    const tag = salary ? `${category}/${salary}` : category
    if (category && !list.draft.categories.includes(tag)) list.setDraft({ ...list.draft, categories: [...list.draft.categories, tag] })
    setEntry({ category: '', salary: '' })
  }

  const toggle = (key) => (item) => list.setDraft({ ...list.draft, [key]: toggleIn(list.draft[key], item) })

  const form = list.editing && (
    <form onSubmit={list.save} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <OutlinedField label="فئة الوظيفة" placeholder="مثلاً: مطور" value={entry.category} onChange={(e) => setEntry({ ...entry, category: e.target.value })} onKeyDown={onEnter(add)} autoFocus />
        <OutlinedField label="الحد الأدنى للراتب" placeholder="300$" value={entry.salary} onChange={(e) => setEntry({ ...entry, salary: e.target.value })} onKeyDown={onEnter(add)} />
      </div>
      <p className="-mt-2 mr-2 text-[10px] text-gray-400 dark:text-card/30">
        <i className="fa-solid fa-circle-info ml-1" /> المبلغ بالدولار / شهرياً
      </p>
      <TagList items={toTags(list.draft.categories)} onRemove={(i) => list.setDraft({ ...list.draft, categories: without(list.draft.categories, i) })} />
      <hr className="border-gray-50 dark:border-card-dark" />
      <div className="grid grid-cols-2 gap-8">
        <CheckList title="نوع العقد المقبول" options={contractTypes} selected={list.draft.contracts} onToggle={toggle('contracts')} />
        <CheckList title="المستوى الوظيفي:" options={seniorityLevels} selected={list.draft.seniority} onToggle={toggle('seniority')} />
      </div>
      <EditActions saveLabel="حفظ التفضيلات" onCancel={list.cancel} divided />
    </form>
  )

  return (
    <ResumeSection title="تفضيلات الوظيفة" icon="fa-briefcase" emptyText="أضف تفضيلاتك الوظيفية" addLabel="تفضيلات الوظيفة" hasData={all(value).length > 0} editing={list.editing} onEdit={list.edit} form={form}>
      <TagList items={toTags(all(value))} />
    </ResumeSection>
  )
}

export function BenefitsSection({ value, onSave }) {
  const list = useListDraft(value, onSave)
  const [text, setText] = useState('')

  const add = () => {
    const item = text.trim()
    if (item && !list.draft.includes(item)) list.setDraft([...list.draft, item])
    setText('')
  }

  const form = list.editing && (
    <form onSubmit={list.save} className="space-y-5">
      <div className="pr-2">
        <CheckList title="اختر المميزات" options={benefitOptions} selected={list.draft} onToggle={(item) => list.setDraft(toggleIn(list.draft, item))} />
      </div>
      <OutlinedField label="أضف ميزة أخرى" placeholder="اكتب الميزة ثم اضغط Enter..." value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onEnter(add)} />
      <TagList items={toTags(list.draft)} onRemove={(i) => list.setDraft(without(list.draft, i))} />
      <EditActions saveLabel="حفظ المميزات" onCancel={list.cancel} divided />
    </form>
  )

  return (
    <ResumeSection title="مميزات الوظيفة المفضلة" icon="fa-wand-magic-sparkles" emptyText="أضف المميزات التي تبحث عنها" addLabel="مميزات الوظيفة" hasData={value.length > 0} editing={list.editing} onEdit={list.edit} form={form}>
      <TagList items={toTags(value)} />
    </ResumeSection>
  )
}
