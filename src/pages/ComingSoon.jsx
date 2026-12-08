import { Link } from 'react-router-dom'

function ComingSoon({ title }) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <title>{`${title} | خطوة`}</title>
      <span className="rounded-full bg-button/10 px-4 py-1 text-xs font-black text-button">قيد التحويل</span>
      <h1 className="text-4xl font-black text-primaryHeading dark:text-white">{title}</h1>
      <p className="font-bold text-text-muted dark:text-text-muted-dark">سيتم إضافة هذه الصفحة قريباً.</p>
      <Link to="/" className="rounded-xl bg-button px-6 py-3 text-sm font-bold text-button-text-dark transition-all active:scale-95">
        الرجوع للرئيسية
      </Link>
    </section>
  )
}

export default ComingSoon
