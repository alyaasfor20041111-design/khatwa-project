import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout, { AuthHeader } from '../../components/auth/AuthLayout'
import { OutlineButton, SubmitButton } from '../../components/auth/AuthFields'
import { linkClass } from '../../components/auth/styles'
import Alert from '../../components/ui/Alert'

const length = 4

function Verify() {
  const navigate = useNavigate()
  const [code, setCode] = useState(Array(length).fill(''))
  const [alert, setAlert] = useState(null)
  const inputs = useRef([])

  const setDigit = (i, value) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    setCode((c) => c.map((d, j) => (j === i ? digit : d)))
    if (digit && i < length - 1) inputs.current[i + 1].focus()
  }

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) inputs.current[i - 1].focus()
  }

  const handlePaste = (e) => {
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length).split('')
    if (!digits.length) return
    e.preventDefault()
    setCode(Array.from({ length }, (_, i) => digits[i] ?? ''))
    inputs.current[Math.min(digits.length, length - 1)].focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (code.some((d) => !d)) return setAlert({ tone: 'warning', title: 'رمز غير مكتمل', text: 'يرجى إدخال رمز التحقق المكون من 4 أرقام' })
    setAlert({ title: 'تم التأكيد بنجاح!', text: 'تم تفعيل حسابك، سيتم توجيهك للصفحة الرئيسية الآن', onConfirm: () => navigate('/') })
  }

  return (
    <AuthLayout title="التحقق من البريد">
      <AuthHeader title="تأكيد الحساب">
        لم يصلك الرمز؟{' '}
        <button type="button" onClick={() => setAlert({ title: 'تمت إعادة الإرسال', text: 'أرسلنا رمز تحقق جديد إلى بريدك الإلكتروني' })} className={`cursor-pointer ${linkClass}`}>
          إعادة إرسال
        </button>
      </AuthHeader>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <p className="mb-2 text-center font-secondary text-secondary text-gray-500">لقد أرسلنا رمز التحقق المكون من 4 أرقام إلى بريدك الإلكتروني</p>
        <div dir="ltr" className="mt-4 flex justify-center gap-4" onPaste={handlePaste}>
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el)}
              value={digit}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => handleKey(i, e)}
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label={`الرقم ${i + 1}`}
              autoFocus={i === 0}
              className="h-15 w-15 rounded-xl border border-gray-100 bg-input text-center text-primary font-bold text-primaryHeading shadow-sm outline-none transition-all focus:border-button focus:ring-2 focus:ring-button/20"
            />
          ))}
        </div>
        <SubmitButton className="mt-4">تأكيد الحساب</SubmitButton>
        <OutlineButton onClick={() => navigate('/signup')}>رجوع لتعديل البيانات</OutlineButton>
      </form>

      <p className="mt-8 text-center font-secondary text-secondary text-gray-500">
        لديك حساب بالفعل؟{' '}
        <Link to="/login" className={linkClass}>
          تسجيل الدخول
        </Link>
      </p>
      <Alert alert={alert} onClose={() => setAlert(null)} />
    </AuthLayout>
  )
}

export default Verify
