function FirstJob() {
  return (
    <section id="start" className="relative scroll-mt-44 py-12 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:gap-16">
          <div className="w-full space-y-6 text-center md:w-1/2 md:text-right">
            <h3 className="text-3xl leading-tight font-black text-primaryHeading md:text-5xl dark:text-dark-heading">
              خطوتك الأولى
              <br />
              <span className="text-button">للعمل لأول مرة</span>
            </h3>
            <p className="text-lg leading-relaxed font-medium text-text-muted md:text-xl dark:text-text-muted-dark">
              البداية في سوق العمل قد تبدو مخيفة، لكنها فرصة ذهبية للنمو. ابدأ بتحديد مهاراتك وكتابة سيرة ذاتية بسيطة، ثم ابحث عن فرص تناسبك كالتدريب الصيفي. لا تخف من التجربة، فكل خطوة تمنحك ثقة أكبر.
            </p>
            <div className="pt-4">
              <a href="#first-job" className="inline-block rounded-xl border border-button/20 bg-button/10 px-8 py-3 font-bold text-button transition-all hover:bg-button hover:text-white dark:bg-button/20">
                دليل المبتدئين
              </a>
            </div>
          </div>
          <div className="group relative w-full md:w-1/2">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-button/10 blur-2xl transition-all group-hover:bg-button/20" />
            <img
              src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1000&auto=format&fit=crop"
              alt="الخطوة الأولى في العمل"
              className="relative h-[350px] w-full rounded-[2rem] border border-card object-cover shadow-2xl md:h-[450px] dark:border-border-dark"
            />
          </div>
        </div>
      </section>
  )
}

export default FirstJob
