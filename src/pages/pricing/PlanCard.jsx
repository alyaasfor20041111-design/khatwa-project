import { Link } from 'react-router-dom'

function PlanCard({ plan }) {
  const highlighted = Boolean(plan.badge)

  return (
    <div className={`group relative flex flex-col rounded-[2.5rem] bg-surface p-8 transition-all dark:bg-card-dark ${highlighted ? 'border-2 border-button shadow-2xl' : 'border border-card shadow-xl hover:border-button/40 dark:border-border-dark'}`}>
      {highlighted && (
        <div className="absolute -top-4 right-1/2 translate-x-1/2 rounded-full bg-button px-6 py-1 text-sm font-black text-white shadow-lg dark:text-button-text-dark">{plan.badge}</div>
      )}
      <h3 className="mb-4 text-2xl font-black text-primaryHeading dark:text-dark-heading">{plan.name}</h3>
      <div className="mb-8 flex items-baseline text-primaryHeading dark:text-white">
        <span className="text-5xl font-black text-button">{plan.price}</span>
        {plan.period && <span className="ms-2 font-bold text-text-muted dark:text-text-muted-dark">{plan.period}</span>}
      </div>
      <ul className="mb-10 flex-grow space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <i className="fa-solid fa-circle-check text-button" />
            <span className="font-bold text-primaryHeading dark:text-white/80">{feature}</span>
          </li>
        ))}
      </ul>
      {plan.free ? (
        <Link to="/signup" className="w-full rounded-2xl border-2 border-button py-4 text-center text-lg font-black text-button transition-all hover:bg-button hover:text-white">
          ابدأ مجاناً
        </Link>
      ) : (
        <Link
          to="/checkout"
          state={{ plan: plan.name, price: plan.price, period: plan.period }}
          className={`w-full rounded-2xl py-4 text-center text-lg font-black transition-all dark:text-button-text-dark ${
            highlighted ? 'bg-button text-white shadow-lg shadow-button/20 hover:bg-button/80' : 'bg-primaryHeading text-white hover:bg-primaryHeading/80 dark:bg-button dark:hover:bg-button/80'
          }`}
        >
          اشترك الآن
        </Link>
      )}
    </div>
  )
}

export default PlanCard
