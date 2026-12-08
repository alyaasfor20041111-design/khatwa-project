import { Link } from 'react-router-dom'
import loginImage from '../../assets/images/login-signup/login.jpg'
import profile from '../../assets/images/resume/profile.png'
import logo from '../../assets/images/logo/logo.png'

export function AuthHeader({ title, children }) {
  return (
    <div className="mb-8 text-center">
      <Link to="/" className="mb-4 flex justify-center">
        <img src={logo} alt="شعار خطوة" className="w-25" />
      </Link>
      {title && <h1 className="text-primary font-bold text-primaryHeading">{title}</h1>}
      {children && <div className="mt-2 font-secondary text-secondary text-gray-500">{children}</div>}
    </div>
  )
}

function AuthLayout({ title, children }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8">
      <title>{`${title} | خطوة`}</title>
      <div className="flex w-full max-w-6xl flex-col overflow-hidden rounded-lg shadow-md md:flex-row">
        <section className="flex w-full flex-col justify-center p-8 md:w-1/2 md:p-12">{children}</section>

        <section className="hidden w-1/2 p-4 md:block">
          <div className="group relative h-full w-full overflow-hidden rounded-xl">
            <img src={loginImage} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/10" />
            <figure className="absolute right-8 bottom-8 left-8 rounded-2xl bg-white/95 p-6 shadow-2xl backdrop-blur-sm">
              <figcaption className="mb-3 flex items-center gap-3">
                <img src={profile} alt="مهند العمر" className="h-10 w-10 rounded-full border-2 border-white" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">مهند العمر</h4>
                  <p className="font-secondary text-[10px] tracking-wider text-gray-500 uppercase">باحث عن عمل</p>
                </div>
              </figcaption>
              <blockquote className="font-secondary text-[13px] leading-relaxed text-gray-600">"أكثر ما لفت انتباهي خلال عملية التقديم هو الاهتمام بالتفاصيل في كل خطوة. كان التواصل مدروساً ومهنياً للغاية."</blockquote>
              <div className="mt-4 flex gap-1.5" aria-hidden="true">
                {[1, 2, 3].map((n) => (
                  <span key={n} className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                ))}
                <span className="h-1.5 w-1.5 rounded-full bg-gray-800" />
              </div>
            </figure>
          </div>
        </section>
      </div>
    </main>
  )
}

export default AuthLayout
