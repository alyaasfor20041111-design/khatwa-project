import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout, { AuthHeader } from '../../components/auth/AuthLayout'
import { AuthInput, OutlineButton, SubmitButton } from '../../components/auth/AuthFields'
import { linkClass } from '../../components/auth/styles'
import Alert from '../../components/ui/Alert'

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [alert, setAlert] = useState(null)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return setAlert({ tone: 'warning', title: 'تنبيه!', text: 'يرجى إدخال البريد الإلكتروني وكلمة المرور' })
    setAlert({ title: 'تم تسجيل الدخول بنجاح', text: 'مرحباً بك مجدداً في خطوة', confirm: 'متابعة', onConfirm: () => navigate('/') })
  }

  return (
    <AuthLayout title="تسجيل الدخول">
      <AuthHeader>
        هل أنت صاحب عمل؟{' '}
        <Link to="/dashboard" className={linkClass}>
          اضغط هنا
        </Link>
      </AuthHeader>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthInput id="email" label="البريد الإلكتروني" required type="email" placeholder="ادخل بريدك الإلكتروني" value={form.email} onChange={update} />
        <AuthInput id="password" label="كلمة المرور" required type="password" placeholder="ادخل كلمة المرور" value={form.password} onChange={update} />
        <div className="flex items-center justify-between font-secondary text-[12px]">
          <label className="flex cursor-pointer items-center gap-2 text-gray-400">
            <input type="checkbox" className="rounded accent-button" />
            تذكرني
          </label>
          <Link to="/forgot-password" className="font-medium text-button transition duration-200 hover:text-button-hover">
            نسيت كلمة المرور؟
          </Link>
        </div>
        <SubmitButton>تسجيل الدخول</SubmitButton>
        <OutlineButton icon="google">الدخول بواسطة جوجل</OutlineButton>
      </form>

      <p className="mt-8 text-center font-secondary text-secondary text-gray-500">
        ليس لديك حساب؟{' '}
        <Link to="/signup" className={linkClass}>
          سجل الآن
        </Link>
      </p>
      <Alert alert={alert} onClose={() => setAlert(null)} />
    </AuthLayout>
  )
}

export default Login
