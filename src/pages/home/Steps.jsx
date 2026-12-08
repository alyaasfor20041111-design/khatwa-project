import { steps } from '../../data/home'

const background = {
  backgroundImage:
    "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop')",
}

function Steps() {
  return (
    <section style={background} className="relative my-[100px] w-full overflow-hidden rounded-[4rem] bg-cover bg-fixed bg-center shadow-2xl">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-button/10 blur-[150px]" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-button/5 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-screen-xl px-8 py-24">
        <div className="mb-24 space-y-4 text-center">
          <h2 className="text-5xl leading-tight font-black text-white md:text-6xl">
            طريقك نحو <span className="text-button">وظيفة الأحلام</span>
          </h2>
          <p className="mx-auto max-w-2xl text-xl font-bold text-gray-300">اتبع هذه الخطوات البسيطة والمدروسة لتصل إلى غايتك المهنية بأسرع وقت.</p>
          <div className="mt-6 flex justify-center gap-2">
            <span className="h-1.5 w-12 rounded-full bg-button" />
            <span className="h-1.5 w-4 rounded-full bg-button/30" />
            <span className="h-1.5 w-4 rounded-full bg-button/30" />
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="group relative rounded-[3.5rem] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all duration-500 hover:border-button/40 hover:bg-white/10">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-button text-2xl font-black text-white shadow-xl shadow-button/30">{i + 1}</div>
              <div className="text-center">
                <h3 className="mb-4 text-2xl font-black text-button">{step.title}</h3>
                <p className="mb-3 text-lg font-bold tracking-wide text-white">{step.subtitle}</p>
                <p className="text-sm leading-relaxed font-medium text-gray-400">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Steps
