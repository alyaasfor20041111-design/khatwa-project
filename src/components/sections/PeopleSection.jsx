import PersonCard from '../cards/PersonCard'

function PeopleSection({ id, title, highlight, people }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-44 py-20">
      <div className="mb-20 flex items-center gap-6">
        <h2 className="text-3xl font-black tracking-wide whitespace-nowrap text-primaryHeading md:text-4xl dark:text-dark-heading">
          {title} <span className="text-button">{highlight}</span>
        </h2>
        <div className="h-[1px] flex-grow rounded-full bg-gradient-to-l from-button/40 to-transparent" />
      </div>
      <ul className="grid grid-cols-1 gap-12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {people.map((person) => (
          <PersonCard key={person.name} {...person} />
        ))}
      </ul>
    </section>
  )
}

export default PeopleSection
