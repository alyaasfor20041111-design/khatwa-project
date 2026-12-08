const background = { backgroundImage: "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1500&auto=format&fit=crop')" }
const chip = 'flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-md'

function FeaturedGuide() {
  return (
    <section id="first-job" className="relative mx-auto my-20 flex min-h-[500px] max-w-6xl scroll-mt-44 items-center overflow-hidden rounded-[2.5rem] shadow-2xl">
      <div style={background} className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-r from-primaryHeading/90 via-primaryHeading/60 to-transparent dark:from-black/90 dark:via-black/70" />

      <div className="relative z-10 max-w-2xl space-y-6 p-8 md:p-16">
        <div className="space-y-2">
          <h2 className="text-4xl leading-tight font-black text-white md:text-5xl">
            أول وظيفة
            <br />
            <span className="text-button">بدون خبرة مسبقة</span>
          </h2>
          <p className="text-xl font-medium text-white/80">دليلك الشامل لاقتناص فرصة أحلامك حتى لو كانت صفحة خبرتك بيضاء.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className={chip}>
            <span className="h-2 w-2 animate-pulse rounded-full bg-button" />
            الكاتب: محمد علي
          </span>
          <span className={chip}>منذ يومين</span>
        </div>
        <p className="max-w-lg text-lg leading-relaxed font-light text-white/70">
          توقف عن القلق بشأن "سنوات الخبرة". نحن نعلمك كيف تبرز مهاراتك الناعمة، مشاريعك الشخصية، وقوة شغفك التي يبحث عنها أصحاب العمل اليوم أكثر من أي وقت مضى.
        </p>
        <div className="pt-4">
          <a href="#posts" className="inline-flex transform items-center gap-3 rounded-2xl bg-button px-8 py-4 font-black text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-button">
            اقرأ المقال الآن
            <i className="fa-solid fa-arrow-left" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default FeaturedGuide
