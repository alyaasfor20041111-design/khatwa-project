import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <title>الصفحة غير موجودة | خطوة</title>
      <span className="text-8xl font-black text-button">404</span>
      <h1 className="text-3xl font-black text-primaryHeading dark:text-white">الصفحة غير موجودة</h1>
      <p className="font-bold text-text-muted dark:text-text-muted-dark">ربما يكون الرابط خاطئاً أو تم نقل الصفحة.</p>
      <Link to="/" className="rounded-xl bg-button px-6 py-3 text-sm font-bold text-button-text-dark transition-all active:scale-95">
        الرجوع للرئيسية
      </Link>
    </section>
  )
}

export default NotFound
