function ReviewCard({ review }) {
  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden rounded-[2.5rem] bg-surface p-8 transition-all duration-300 dark:bg-card-dark ${
        review.featured ? 'z-10 border-2 border-button shadow-2xl lg:scale-105' : 'border border-card shadow-xl hover:shadow-2xl dark:border-border-dark'
      }`}
    >
      {review.featured && <div className="absolute top-0 left-0 rounded-br-2xl bg-button px-4 py-1 text-xs font-black text-white">الأكثر تفاعلاً</div>}
      <div className="mb-8 flex h-16 items-start justify-between sm:h-20">
        <div className="flex items-center gap-4">
          <img src={review.image} alt={review.name} className="aspect-square h-14 w-14 rounded-2xl border-2 border-button object-cover shadow-md sm:h-16 sm:w-16" />
          <div>
            <h4 className="text-base font-black text-primaryHeading sm:text-lg dark:text-dark-heading">{review.name}</h4>
            <p className="text-xs font-bold text-button sm:text-sm">{review.role}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 rounded-xl bg-amber-50 px-3 py-1 text-amber-500 dark:bg-amber-900/20">
          <span className="text-sm font-black">{review.rating}</span>
          <i className="fa-solid fa-star text-xs" />
        </div>
      </div>
      <p className="flex-grow text-base leading-relaxed font-medium text-text-muted italic sm:text-[17px] dark:text-text-muted-dark">"{review.text}"</p>
      <div className="mt-8 flex items-center gap-6 border-t border-card pt-6 dark:border-border-dark">
        <span className="flex items-center gap-2">
          <i className="fa-regular fa-thumbs-up text-xl text-button" />
          <span className="font-bold dark:text-white">{review.likes}</span>
        </span>
        <span className="flex items-center gap-2 opacity-40">
          <i className="fa-solid fa-thumbs-down text-xl" />
          <span className="font-bold dark:text-white">{review.dislikes}</span>
        </span>
      </div>
    </div>
  )
}

export default ReviewCard
