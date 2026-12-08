import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import WavyHighlight from '../../components/ui/WavyHighlight'
import heroImage from '../../assets/images/herosection.png'

const avatars = [1, 2, 3].map((n) => `https://i.pravatar.cc/150?u=${n}`)

function Hero() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate(query.trim() ? `/jobs?q=${encodeURIComponent(query.trim())}` : '/jobs')
  }

  return (
    <section className="group/section relative overflow-hidden rounded-[2.5rem] border border-card bg-surface p-8 shadow-xl transition-all duration-500 md:rounded-[4rem] md:p-16 lg:p-20 dark:border-border-dark dark:bg-surface-dark">
      <div className="pointer-events-none absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-button/5 transition-transform duration-1000 group-hover/section:translate-x-16" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primaryHeading/5 opacity-50 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
        <div className="order-2 w-full space-y-8 lg:order-1 lg:w-1/2">
          <div className="space-y-5">
            <div className="inline-flex animate-bounce-subtle items-center gap-2 rounded-full border border-button/10 bg-white/80 px-4 py-2 text-xs font-black text-button shadow-sm dark:bg-card-dark/80">
              <span>نتمنى لك يوماً سعيداً</span>
              <span className="text-lg">😊</span>
            </div>
            <h1 className="text-4xl leading-tight font-black text-primaryHeading md:text-5xl lg:text-6xl dark:text-dark-heading">
              مستقبلك يبدأ <br />
              <WavyHighlight className="mt-2 text-button">بخطوة بسيطة معنا</WavyHighlight>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed font-medium text-text-muted md:text-xl dark:text-text-muted-dark">
              نحن هنا لنكون رفيقك في رحلة البحث عن شغفك، <span className="text-primaryHeading dark:text-white">بكل ودّ واحترافية.</span> ✨
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] bg-white/70 p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] backdrop-blur-md transition-all duration-300 focus-within:shadow-[0_20px_50px_-15px_rgba(33,234,200,0.2)] dark:bg-card-dark/60"
          >
            <div className="flex flex-col gap-2 md:flex-row">
              <div className="group/input relative flex-grow">
                <i className="fa-solid fa-magnifying-glass absolute top-1/2 right-5 -translate-y-1/2 text-button/40 transition-colors group-focus-within/input:text-button" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ما هي الوظيفة التي تحلم بها"
                  aria-label="ابحث عن وظيفة"
                  className="w-full border-none bg-transparent py-4 pr-14 pl-1 text-base font-bold outline-none placeholder:text-text-muted/50 dark:text-white"
                />
              </div>
              <button type="submit" className="flex cursor-pointer items-center justify-center gap-2 rounded-[1.5rem] bg-button px-10 py-4 font-black text-white shadow-lg shadow-button/20 transition-all hover:bg-button-hover active:scale-95">
                <span>انطلق الآن</span>
                <i className="fa-solid fa-paper-plane text-xs" />
              </button>
            </div>
          </form>

          <div className="flex animate-fade-in items-center gap-4 pt-4">
            <div className="flex -space-x-3 space-x-reverse">
              {avatars.map((src) => (
                <img key={src} src={src} alt="" className="h-10 w-10 rounded-full border-2 border-surface object-cover dark:border-surface-dark" />
              ))}
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-surface bg-button text-[10px] font-bold text-white dark:border-surface-dark">+5k</div>
            </div>
            <div>
              <p className="text-sm leading-tight font-bold text-primaryHeading dark:text-white">انضم لـ 5 آلاف باحث عن عمل</p>
              <p className="text-[11px] font-medium text-text-muted">
                وجدوا طريقهم المهني معنا.. <span className="text-button">عقبالك! ✨</span>
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 w-full lg:order-2 lg:w-1/2">
          <div className="group/image relative px-4">
            <div className="absolute -inset-4 rounded-[4rem] bg-button/10 opacity-0 blur-2xl transition-opacity duration-1000 group-hover/image:opacity-100" />
            <div className="relative aspect-square animate-float overflow-hidden rounded-[3rem] border-4 border-white shadow-2xl md:aspect-[4/3] lg:aspect-square dark:border-border-dark">
              <img src={heroImage} alt="طريق النجاح" className="h-full w-full object-cover transition-transform duration-[3s] group-hover/image:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-primaryHeading/20 to-transparent" />
            </div>
            <div className="absolute top-10 -right-4 animate-bounce-subtle rounded-2xl border border-button/10 bg-white/90 p-4 shadow-xl backdrop-blur dark:bg-card-dark/90">
              <span className="text-sm font-black text-primaryHeading italic dark:text-white">"أنت تستطيع! 💪"</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
