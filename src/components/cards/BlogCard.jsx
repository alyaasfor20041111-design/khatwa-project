import { Link } from 'react-router-dom'

function BlogCard({ post }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-card bg-surface shadow-sm transition-all duration-500 hover:border-button/50 dark:border-border-dark dark:bg-surface-dark">
      <div className="relative h-52 overflow-hidden">
        <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <span className="absolute top-4 right-4 rounded-full bg-primaryHeading/80 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md dark:bg-button/80">{post.category}</span>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center gap-3 text-[11px] font-bold tracking-wider text-text-muted uppercase dark:text-button">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-button" />
            {post.author}
          </span>
          <span>•</span>
          <span>{post.date}</span>
        </div>
        <h3 className="text-xl font-black text-primaryHeading transition-colors group-hover:text-button dark:text-dark-heading">{post.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">{post.excerpt}</p>
        <Link to="/blog" className="group/link inline-flex items-center gap-2 text-sm font-bold text-button">
          اقرأ المزيد
          <i className="fa-solid fa-arrow-left text-xs transition-transform group-hover/link:-translate-x-1" />
        </Link>
      </div>
    </article>
  )
}

export default BlogCard
