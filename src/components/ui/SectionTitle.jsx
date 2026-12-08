function SectionTitle({ title, highlight, line = 'h-1 bg-card dark:bg-card-dark' }) {
  return (
    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
      <h2 className="text-center text-3xl font-black text-primaryHeading md:text-right md:text-4xl dark:text-dark-heading">
        {title} <span className="text-button">{highlight}</span>
      </h2>
      <div className={`mx-8 hidden flex-grow rounded-full md:block ${line}`} />
    </div>
  )
}

export default SectionTitle
