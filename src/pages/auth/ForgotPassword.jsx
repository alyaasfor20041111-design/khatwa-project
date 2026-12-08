import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout, { AuthHeader } from '../../components/auth/AuthLayout'
import { AuthInput, OutlineButton, SubmitButton } from '../../components/auth/AuthFields'
import { linkClass } from '../../components/auth/styles'
import Alert from '../../components/ui/Alert'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [sentTo, setSentTo] = useState('')
  const [alert, setAlert] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return setAlert({ tone: 'warning', title: 'حقل فارغ!', text: 'يرجى كتابة البريد الإلكتروني أولاً لتتمكن من استعادة حسابك.' })
    if (!emailPattern.test(email)) return setAlert({ tone: 'error', title: 'بريد غير صالح!', text: 'يرجى إدخال بريد إلكتروني حقيقي (مثال: example@gmail.com).', confirm: 'محاولة أخرى' })
    setSentTo(email)
  }

  return (
    <AuthLayout title="نسيت كلمة المرور">
      {sentTo ? (
        <div className="animate-fade-in">
          <AuthHeader title="نسيت كلمة المرور؟">
            <p>لقد أرسلنا بريداً إلكترونياً إلى</p>
            <p className="text-lg font-bold text-primaryHeading">{sentTo}</p>
            <p className="mt-2 text-sm leading-relaxed">يرجى مراجعة صندوق الوارد الخاص بك واتباع التعليمات لإعادة تعيين كلمة المرور الخاصة بك.</p>
            <p className="mt-4 text-xs">
              لم تصلك الرسالة؟{' '}
              <button type="button" onClick={() => setAlert({ title: 'تمت إعادة الإرسال', text: `أرسلنا الرابط مرة أخرى إلى ${sentTo}` })} className={`cursor-pointer ${linkClass}`}>
                إعادة الإرسال
              </button>
            </p>
          </AuthHeader>
        </div>
      ) : (
        <>
          <AuthHeader title="نسيت كلمة المرور؟">لا تقلق، أدخل بريدك الإلكتروني وسنرسل لك رابطاً لاستعادة حسابك</AuthHeader>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <AuthInput id="email" label="البريد الإلكتروني" required type="email" placeholder="ادخل بريدك الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} />
            <SubmitButton>إرسال رابط الاستعادة</SubmitButton>
          </form>
        </>
      )}

      <OutlineButton onClick={() => navigate('/login')}>العودة لتسجيل الدخول</OutlineButton>
      <p className="mt-8 text-center font-secondary text-secondary text-gray-500">
        تواجه مشكلة؟{' '}
        <Link to="/contact" className={linkClass}>
          اتصل بالدعم الفني
        </Link>
      </p>
      <Alert alert={alert} onClose={() => setAlert(null)} />
    </AuthLayout>
  )
}

export default ForgotPassword
