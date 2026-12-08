import { useState } from 'react'
import { testimonials } from '../../data/about'

const slots = {
  '-2': { transform: 'translate(-360px, 30px) scale(0.7)', opacity: 0.1 },
  '-1': { transform: 'translate(-200px, 15px)', opacity: 0.3 },
  0: { transform: 'scale(1.1)' },
  1: { transform: 'translate(200px, 15px)', opacity: 0.3 },
  2: { transform: 'translate(360px, 30px) scale(0.7)', opacity: 0.1 },
}

function Testimonials() {
  const [current, setCurrent] = useState(2)
  const review = testimonials[current]
  const move = (step) => setCurrent((i) => (i + step + testimonials.length) % testimonials.length)

  return (
    <section id="says" className="scroll-mt-44 bg-transparent py-20 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 text-center md:px-12">
        <div className="mb-20 space-y-4">
          <h2 className="text-5xl font-black tracking-tighter text-primaryHeading md:text-6xl dark:text-dark-heading">
            ماذا يقول <span className="text-button">عملاؤنا</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg font-medium text-text-muted opacity-80 dark:text-text-muted-dark">قصص نجاح حقيقية من أشخاص غيّروا مسارهم المهني مع منصة خطوة.</p>
        </div>

        <div className="relative mb-20 flex h-40 items-center justify-center overflow-hidden">
          <div className="relative flex h-full w-full max-w-4xl items-center justify-center">
            {testimonials.map((person, i) => {
              const slot = slots[i - current]
              const isActive = i === current
              return (
                <button
                  key={person.name}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={person.name}
                  style={slot}
                  className={`absolute cursor-pointer rounded-full bg-white p-[5px] transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    isActive ? 'z-[100] h-[140px] w-[140px] border-2 border-button-hover shadow-[0_30px_60px_-12px_rgba(0,0,0,0.12)]' : 'z-10 h-[85px] w-[85px] grayscale'
                  } ${slot ? '' : 'pointer-events-none opacity-0'}`}
                >
                  <img src={person.image} alt="" className="h-full w-full rounded-full object-cover" />
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 text-button/10 select-none dark:text-button/5">
            <i className="fa-solid fa-quote-right text-[120px]" />
          </div>
          <div key={current} className="relative z-10 animate-fade-in">
            <p className="mb-10 text-2xl leading-snug font-bold text-primaryHeading italic md:text-3xl dark:text-dark-heading">"{review.text}"</p>
            <div className="flex flex-col items-center">
              <h4 className="text-xl font-black tracking-widest text-button uppercase">{review.name}</h4>
              <p className="mt-2 text-xs font-bold tracking-[0.3em] text-text-muted uppercase opacity-60 dark:text-text-muted-dark">{review.role}</p>
            </div>
          </div>

          <div className="mt-16 flex items-center justify-center gap-16 md:gap-24">
            <button type="button" onClick={() => move(1)} aria-label="التالي" className="cursor-pointer p-3 text-text-muted transition-all outline-none hover:-translate-x-2 hover:text-button dark:text-text-muted-dark">
              <i className="fa-solid fa-chevron-left text-3xl md:text-4xl" />
            </button>
            <button type="button" onClick={() => move(-1)} aria-label="السابق" className="cursor-pointer p-3 text-text-muted transition-all outline-none hover:translate-x-2 hover:text-button dark:text-text-muted-dark">
              <i className="fa-solid fa-chevron-right text-3xl md:text-4xl" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
