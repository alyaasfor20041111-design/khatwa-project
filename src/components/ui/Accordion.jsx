import { useState } from 'react'

function Accordion({ items }) {
  const [open, setOpen] = useState(null)

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.question} className={`overflow-hidden rounded-2xl border bg-surface transition-all duration-300 md:rounded-[2rem] dark:bg-card-dark ${isOpen ? 'border-button' : 'border-card dark:border-border-dark'}`}>
            <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="group flex w-full cursor-pointer items-center justify-between p-5 text-right focus:outline-none md:p-8">
              <span className="text-lg font-bold text-primaryHeading transition-colors group-hover:text-button md:text-xl dark:text-dark-heading">{item.question}</span>
              <i className={`fa-solid fa-chevron-down text-button transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <div className="animate-fade-in px-5 pb-5 md:px-8 md:pb-8">
                <p className="border-t border-card pt-4 text-base leading-relaxed font-medium text-text-muted md:text-lg dark:border-border-dark dark:text-text-muted-dark">{item.answer}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Accordion
