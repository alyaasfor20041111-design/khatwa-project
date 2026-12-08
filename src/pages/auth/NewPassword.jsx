import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout, { AuthHeader } from '../../components/auth/AuthLayout'
import { AuthInput, SubmitButton } from '../../components/auth/AuthFields'
import { linkClass } from '../../components/auth/styles'
import Alert from '../../components/ui/Alert'

function NewPassword() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ password: '', confirm: '' })
  const [alert, setAlert] = useState(null)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.password || !form.confirm) return setAlert({ tone: 'warning', title: 'حقول فارغة', text: 'يرجى إدخال كلمة المرور الجديدة وتأكيدها' })
    if (form.password !== form.confirm) return setAlert({ tone: 'error', title: 'خطأ في التطابق', text: 'كلمتا المرور غير متطابقتين، يرجى التأكد منهما', confirm: 'محاولة أخرى' })
    setAlert({ title: 'تم التغيير بنجاح!', text: 'يمكنك الآن استخدام كلمة المرور الجديدة لتسجيل الدخول', confirm: 'الانتقال لتسجيل الدخول', onConfirm: () => navigate('/login') })
  }

  return (
    <AuthLayout title="كلمة المرور الجديدة">
      <AuthHeader title="تعيين كلمة مرور جديدة">أدخل كلمة المرور الجديدة لحسابك</AuthHeader>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthInput id="password" label="كلمة المرور" required type="password" placeholder="••••••••" value={form.password} onChange={update} />
        <AuthInput id="confirm" label="تأكيد كلمة المرور" required type="password" placeholder="••••••••" value={form.confirm} onChange={update} />
        <SubmitButton>حفظ كلمة المرور الجديدة</SubmitButton>
        <p className="text-center font-secondary text-sm text-gray-500">
          لا ترغب في تغييرها؟{' '}
          <Link to="/login" className={linkClass}>
            العودة لتسجيل الدخول
          </Link>
        </p>
      </form>
      <Alert alert={alert} onClose={() => setAlert(null)} />
    </AuthLayout>
  )
}

export default NewPassword
