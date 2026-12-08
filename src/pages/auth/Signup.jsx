import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout, { AuthHeader } from '../../components/auth/AuthLayout'
import { AuthInput, OutlineButton, SubmitButton, TextButton } from '../../components/auth/AuthFields'
import { inputClass, linkClass } from '../../components/auth/styles'
import Alert from '../../components/ui/Alert'

const steps = [
  { title: 'إنشاء حساب جديد', text: 'يرجى إدخال بياناتك الشخصية لإعداد حسابك' },
  { title: 'ما هو موقعك؟', text: 'نستخدم هذا لمطابقة العروض القريبة منك' },
  { title: 'ما هو الراتب الأدنى الذي تريده؟', text: 'نستخدم هذا لمطابقة العروض المناسبة لميزانيتك' },
  { title: 'ارفع سيرتك الذاتية', text: 'ارفع ملفك لتجد أفضل الفرص بناءً على خبرتك' },
]

const initialForm = { name: '', email: '', password: '', confirm: '', location: '', postal: '', salary: '', period: 'شهرياً' }

function Signup() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [file, setFile] = useState(null)
  const [alert, setAlert] = useState(null)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const back = () => setStep(step - 1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step === 0) {
      if (!form.name || !form.email || !form.password) return setAlert({ tone: 'warning', title: 'حقول مطلوبة', text: 'يرجى تعبئة جميع الحقول المطلوبة' })
      if (form.password !== form.confirm) return setAlert({ tone: 'error', title: 'خطأ في التطابق', text: 'كلمتا المرور غير متطابقتين، يرجى التأكد منهما', confirm: 'محاولة أخرى' })
    }
    if (step < steps.length - 1) return setStep(step + 1)
    setAlert({ title: 'تم بنجاح!', text: 'لقد تم حفظ بياناتك بنجاح، يرجى تفعيل الحساب عبر الكود المرسل لبريدك.', confirm: 'تفعيل الحساب', onConfirm: () => navigate('/verify') })
  }

  return (
    <AuthLayout title="إنشاء حساب جديد">
      <div className="mb-8 flex items-center justify-center gap-2 px-4" aria-label={`الخطوة ${step + 1} من ${steps.length}`}>
        {steps.map((s, i) => (
          <div key={s.title} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? 'bg-button' : 'bg-gray-100'}`} />
        ))}
      </div>

      <div key={step} className="animate-fade-in">
        <AuthHeader title={steps[step].title}>{steps[step].text}</AuthHeader>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {step === 0 && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <AuthInput id="name" label="الاسم الكامل" required placeholder="ادخل اسمك الكامل" value={form.name} onChange={update} />
                <AuthInput id="email" label="البريد الإلكتروني" required type="email" placeholder="ادخل بريدك الإلكتروني" value={form.email} onChange={update} />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <AuthInput id="password" label="كلمة المرور" required type="password" placeholder="ادخل كلمة المرور" value={form.password} onChange={update} />
                <AuthInput id="confirm" label="تأكيد كلمة المرور" required type="password" placeholder="أعد إدخال كلمة المرور" value={form.confirm} onChange={update} />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <AuthInput id="location" label="الموقع" placeholder="ادخل موقعك" value={form.location} onChange={update} />
              <AuthInput id="postal" label="الرمز البريدي" placeholder="ادخل الرمز البريدي" value={form.postal} onChange={update} />
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label htmlFor="salary" className="mb-2 block text-xs font-bold text-primaryHeading">
                  الحد الأدنى للراتب
                </label>
                <input id="salary" name="salary" type="number" min="0" placeholder="0.00" value={form.salary} onChange={update} className={inputClass} />
                <p className="mt-1 text-[10px] text-gray-400 italic">المبلغ باليورو</p>
              </div>
              <div>
                <label htmlFor="period" className="mb-2 block text-xs font-bold text-primaryHeading">
                  فترة الدفع
                </label>
                <select id="period" name="period" value={form.period} onChange={update} className={inputClass}>
                  {['شهرياً', 'سنوياً', 'أسبوعياً'].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {step === 3 && (
            <label className="relative mb-6 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50/50 p-10 text-center transition hover:border-button">
              <input type="file" accept=".pdf,.docx" className="sr-only" onChange={(e) => setFile(e.target.files[0] ?? null)} />
              <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                <i className="fa-solid fa-cloud-arrow-up text-xl text-button" />
              </span>
              <span className={`font-secondary text-sm font-bold ${file ? 'text-button' : 'text-primaryHeading'}`}>{file ? `تم اختيار: ${file.name}` : 'اسحب وأفلت الملف هنا'}</span>
              <span className="font-secondary text-[10px] text-gray-400">PDF, DOCX (الحد الأقصى 10 ميجابايت)</span>
              <span className="mt-2 rounded-xl border border-gray-200 px-6 py-2 text-xs font-bold text-primaryHeading transition duration-200 hover:bg-button">اختر ملف</span>
            </label>
          )}

          <SubmitButton className="mt-4">{['إنشاء حساب', 'متابعة', 'متابعة', 'إنهاء التسجيل'][step]}</SubmitButton>
          {step > 0 && <TextButton onClick={back}>رجوع</TextButton>}
        </form>
      </div>

      {step === 0 && (
        <>
          <OutlineButton icon="google">التسجيل بواسطة جوجل</OutlineButton>
          <p className="mt-8 text-center font-secondary text-secondary text-gray-500">
            لديك حساب بالفعل؟{' '}
            <Link to="/login" className={linkClass}>
              تسجيل الدخول
            </Link>
          </p>
        </>
      )}
      <Alert alert={alert} onClose={() => setAlert(null)} />
    </AuthLayout>
  )
}

export default Signup
