import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import EditActions from '../../components/dashboard/EditActions'
import EditButton from '../../components/dashboard/EditButton'
import OutlinedField from '../../components/dashboard/OutlinedField'
import Panel from '../../components/dashboard/Panel'
import SectionCard from '../../components/dashboard/SectionCard'
import Alert from '../../components/ui/Alert'
import Toast from '../../components/ui/Toast'
import { useStoredState } from '../../hooks/useStoredState'
import { useToast } from '../../hooks/useToast'
import { activeSession, infoCards, notificationPrefs } from '../../data/settings'

const outlineButton = 'w-full cursor-pointer rounded-xl border border-button px-6 py-2 text-xs font-bold text-button transition hover:bg-button/5 sm:w-auto dark:border-icon dark:text-icon'
const labelClass = 'text-[11px] font-bold text-gray-400 dark:text-card/40'
const valueClass = 'text-sm font-bold text-gray-700 dark:text-card'

function NameSection({ user, onSave, notify }) {
  const [draft, setDraft] = useState(null)

  const save = (e) => {
    e.preventDefault()
    if (!draft.firstName.trim() || !draft.lastName.trim()) return notify({ tone: 'error', title: 'بيانات ناقصة', text: 'يرجى إدخال الاسم كاملاً' })
    onSave({ firstName: draft.firstName.trim(), lastName: draft.lastName.trim() })
    setDraft(null)
  }

  const editButton = !draft && <EditButton label="تعديل الاسم" onClick={() => setDraft({ firstName: user.firstName, lastName: user.lastName })} />

  return (
    <SectionCard title="الاسم الكامل" icon="fa-regular fa-user" action={editButton}>
      {draft ? (
        <form onSubmit={save} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <OutlinedField label="الاسم الأول" value={draft.firstName} onChange={(e) => setDraft({ ...draft, firstName: e.target.value })} autoFocus />
            <OutlinedField label="الكنية" value={draft.lastName} onChange={(e) => setDraft({ ...draft, lastName: e.target.value })} />
          </div>
          <EditActions onCancel={() => setDraft(null)} />
        </form>
      ) : (
        <dl className="grid grid-cols-2 gap-4">
          <div>
            <dt className={`${labelClass} mb-1`}>الاسم الأول</dt>
            <dd className={valueClass}>{user.firstName}</dd>
          </div>
          <div>
            <dt className={`${labelClass} mb-1`}>الكنية</dt>
            <dd className={valueClass}>{user.lastName}</dd>
          </div>
        </dl>
      )}
    </SectionCard>
  )
}

function EmailSection({ email, onSave, notify }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState('')

  const open = () => {
    setValue('')
    setEditing(true)
  }

  const save = (e) => {
    e.preventDefault()
    if (!value.trim().includes('@')) return notify({ tone: 'error', title: 'بريد غير صالح', text: 'يرجى إدخال عنوان بريد إلكتروني صحيح يحتوي على @' })
    onSave({ email: value.trim() })
    setEditing(false)
  }

  return (
    <SectionCard title="الحساب" icon="fa-regular fa-address-book">
      {editing ? (
        <form onSubmit={save} noValidate className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <OutlinedField label="البريد الإلكتروني الحالي" value={email} readOnly dir="ltr" />
            <OutlinedField label="البريد الإلكتروني الجديد" required type="email" value={value} onChange={(e) => setValue(e.target.value)} dir="ltr" autoFocus />
          </div>
          <EditActions onCancel={() => setEditing(false)} />
        </form>
      ) : (
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className={`${labelClass} mb-1 text-[12px]`}>البريد الإلكتروني</p>
            <p className={valueClass}>{email}</p>
          </div>
          <button type="button" onClick={open} className={outlineButton}>
            إعادة تعيين البريد
          </button>
        </div>
      )}
    </SectionCard>
  )
}

function SecuritySection({ notify }) {
  const [form, setForm] = useState(null)

  const save = (e) => {
    e.preventDefault()
    const { oldPass, newPass } = form
    if (!oldPass.trim() || !newPass.trim()) return notify({ tone: 'error', title: 'حقول فارغة', text: 'يرجى إدخال كلمة المرور القديمة والجديدة للمتابعة' })
    if (newPass.length < 8) return notify({ tone: 'warning', title: 'كلمة مرور قصيرة', text: 'للأمان، يجب أن تكون كلمة المرور الجديدة 8 أحرف على الأقل', confirm: 'تعديل' })
    if (oldPass === newPass) return notify({ tone: 'info', title: 'تنبيه الأمان', text: 'كلمة المرور الجديدة مطابقة للقديمة، يرجى اختيار كلمة مختلفة تماماً', confirm: 'فهمت' })
    notify({ title: 'تم التحديث!', text: 'تم تغيير كلمة المرور بنجاح' })
    setForm(null)
  }

  return (
    <SectionCard title="الأمان" icon="fa-solid fa-shield-halved">
      {form ? (
        <form onSubmit={save} className="space-y-6 pt-2">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <OutlinedField label="كلمة المرور القديمة" type="password" placeholder="••••••••" autoComplete="current-password" value={form.oldPass} onChange={(e) => setForm({ ...form, oldPass: e.target.value })} autoFocus />
            <OutlinedField label="كلمة المرور الجديدة" type="password" placeholder="••••••••" autoComplete="new-password" value={form.newPass} onChange={(e) => setForm({ ...form, newPass: e.target.value })} />
          </div>
          <EditActions onCancel={() => setForm(null)} />
        </form>
      ) : (
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className={`${labelClass} mb-1`}>كلمة المرور</p>
            <p className={`${valueClass} tracking-widest`}>••••••••••••</p>
          </div>
          <button type="button" onClick={() => setForm({ oldPass: '', newPass: '' })} className={outlineButton}>
            تغيير كلمة المرور
          </button>
        </div>
      )}
    </SectionCard>
  )
}

function Switch({ id, checked, onChange, label }) {
  return (
    <label htmlFor={id} className="relative inline-flex cursor-pointer items-center">
      <input id={id} type="checkbox" checked={checked} onChange={onChange} aria-label={label} className="peer sr-only" />
      <span className="h-6 w-11 rounded-full bg-gray-200 transition peer-checked:bg-button peer-focus-visible:ring-2 peer-focus-visible:ring-button/40 after:absolute after:top-0.5 after:right-0.5 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:-translate-x-full peer-checked:after:border-white dark:bg-card-dark/30 dark:peer-checked:bg-icon" />
    </label>
  )
}

function NotificationSettings() {
  const [prefs, setPrefs] = useStoredState('khattwa-notify', {})

  return (
    <SectionCard title="الإشعارات" icon="fa-regular fa-bell">
      <ul className="space-y-6">
        {notificationPrefs.map((pref) => (
          <li key={pref.id} className="flex items-center justify-between">
            <div>
              <p className={valueClass}>{pref.title}</p>
              <p className="text-[11px] text-gray-400 dark:text-card/40">{pref.text}</p>
            </div>
            <Switch id={pref.id} label={pref.title} checked={Boolean(prefs[pref.id])} onChange={(e) => setPrefs({ ...prefs, [pref.id]: e.target.checked })} />
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}

function SessionsCard({ onTerminate }) {
  return (
    <Panel className="bg-white p-6 text-center dark:bg-surface-dark">
      <div className="mb-6">
        <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gray-50 dark:bg-input-dark/40">
          <i className="fa-solid fa-laptop-medical text-2xl text-button dark:text-icon" />
        </span>
        <h3 className="font-bold text-primaryHeading dark:text-white">الأجهزة المتصلة</h3>
        <p className="text-[11px] text-gray-400 dark:text-card/40">إدارة الجلسات النشطة لحسابك</p>
      </div>
      <div className="space-y-4 text-right">
        <div className="flex items-center gap-4 rounded-xl border border-teal-50 bg-teal-50/30 p-4 dark:border-card-dark/30 dark:bg-input-dark/20">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-surface-dark">
            <i className="fa-solid fa-desktop text-button dark:text-icon" />
          </span>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-primaryHeading dark:text-card">{activeSession.device}</p>
              <span className="rounded-full bg-button/10 px-2 py-0.5 text-[9px] font-bold text-button dark:bg-icon/10 dark:text-icon">الجهاز الحالي</span>
            </div>
            <p className="mt-0.5 text-[10px] text-gray-400 dark:text-card/40">{activeSession.status}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onTerminate}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-100 py-3 text-xs font-bold text-red-500 transition-all hover:bg-red-50 dark:border-red-900/30 dark:text-red-400 dark:hover:bg-red-900/10"
        >
          <i className="fa-solid fa-power-off" /> إنهاء جميع الجلسات الأخرى
        </button>
      </div>
    </Panel>
  )
}

function InfoCard({ card }) {
  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-100 dark:border-card-dark/20 dark:bg-surface-dark dark:hover:border-icon/40">
      <span className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg ${card.iconBg}`}>
        <i className={`fa-solid ${card.icon}`} />
      </span>
      <h4 className="mb-2 text-sm font-bold text-primaryHeading dark:text-white">{card.title}</h4>
      <p className="text-[11px] leading-relaxed text-gray-400 italic dark:text-card/40">
        {card.text} {card.highlight && <span className="font-bold text-button/80 dark:text-icon/80">{card.highlight}</span>} {card.after}
      </p>
    </article>
  )
}

function Settings() {
  const { user, setUser } = useOutletContext()
  const [alert, setAlert] = useState(null)
  const [toast, setToast] = useToast()
  const navigate = useNavigate()

  const updateUser = (changes) => setUser({ ...user, ...changes })

  const saveEmail = (changes) => {
    updateUser(changes)
    setToast({ message: 'تم تحديث البريد الإلكتروني بنجاح' })
  }

  const terminateSessions = () =>
    setAlert({
      tone: 'danger',
      title: 'تأكيد تسجيل الخروج؟',
      text: 'سيتم إنهاء جميع الجلسات الأخرى باستثناء هذا المتصفح.',
      confirm: 'نعم، قم بإنهاء الجلسات',
      cancel: 'إلغاء',
      onConfirm: () => setAlert({ title: 'تمت العملية', text: 'تم إنهاء جميع الجلسات الأخرى بنجاح.', confirm: 'ممتاز' }),
    })

  const deleteAccount = () =>
    setAlert({
      tone: 'danger',
      title: 'هل أنت متأكد؟',
      text: 'لن تتمكن من استعادة بياناتك بعد هذه الخطوة!',
      confirm: 'نعم، احذف الحساب',
      cancel: 'إلغاء',
      onConfirm: () => {
        localStorage.clear()
        setAlert({ title: 'تم الحذف!', text: 'تم مسح جميع بياناتك بنجاح.', onConfirm: () => navigate('/login') })
      },
    })

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <NameSection user={user} onSave={updateUser} notify={setAlert} />
          <EmailSection email={user.email} onSave={saveEmail} notify={setAlert} />
          <SecuritySection notify={setAlert} />
          <NotificationSettings />
          <div className="p-6">
            <h4 className="mb-2 text-sm font-bold text-primaryHeading dark:text-white">حذف الحساب</h4>
            <p className="mb-4 text-xs leading-relaxed text-gray-400 dark:text-card/40">بمجرد حذف حسابك، لن تتمكن من استعادة أي بيانات أو ملفات مرتبطة به. يرجى التأكد من قرارك.</p>
            <button type="button" onClick={deleteAccount} className="cursor-pointer rounded-xl bg-red-500 px-6 py-2.5 text-xs font-bold text-white shadow-sm shadow-red-100 transition duration-200 hover:bg-red-600 dark:shadow-none">
              حذف الحساب نهائياً
            </button>
          </div>
        </div>
        <aside className="space-y-6">
          <SessionsCard onTerminate={terminateSessions} />
          <div className="grid grid-cols-1 gap-4">
            {infoCards.map((card) => (
              <InfoCard key={card.title} card={card} />
            ))}
          </div>
        </aside>
      </div>
      <Alert alert={alert} onClose={() => setAlert(null)} />
      <Toast toast={toast} />
    </div>
  )
}

export default Settings
