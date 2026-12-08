import Pagination from './Pagination'

function FilteredResults({ id, sidebar, items, gridKey, emptyText, page, pages, onPageChange, renderItem }) {
  const changePage = (n) => {
    onPageChange(n)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex flex-col items-start gap-6 md:gap-8 lg:grid lg:grid-cols-[280px_1fr]">
      {sidebar}
      <section id={id} className="w-full min-w-0 scroll-mt-32 space-y-6">
        {items.length ? (
          <div key={gridKey} className="grid animate-fade-in grid-cols-1 gap-4 md:grid-cols-2">
            {items.map(renderItem)}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-card bg-surface p-8 text-center text-sm font-bold text-text-muted dark:border-border-dark dark:bg-surface-dark dark:text-text-muted-dark">{emptyText}</p>
        )}
        <Pagination page={page} pages={pages} onChange={changePage} />
      </section>
    </div>
  )
}

export default FilteredResults
