import { useState } from 'react'
import Pagination from '../../components/ui/Pagination'

const perPage = 3

function AllPosts({ posts }) {
  const [page, setPage] = useState(1)
  const pages = Math.ceil(posts.length / perPage)
  const current = Math.min(page, pages || 1)
  const visible = posts.slice((current - 1) * perPage, current * perPage)

  const changePage = (n) => {
    setPage(n)
    document.getElementById('posts')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="posts" className="mx-auto min-h-screen max-w-6xl scroll-mt-44 py-20">
      <div className="mb-12 flex items-center gap-4 px-4 md:px-0">
        <h2 className="text-3xl font-black whitespace-nowrap text-primaryHeading md:text-4xl dark:text-dark-heading">
          كل <span className="text-button">المنشورات</span>
        </h2>
        <div className="h-[2px] flex-grow rounded-full bg-button/20" />
      </div>

      {visible.length ? (
        <ul key={current} className="grid animate-fade-in gap-8 px-4 md:px-0">
          {visible.map((post) => (
            <li key={post.id} className="group">
              <article className="flex flex-col items-stretch overflow-hidden rounded-[2rem] border border-card bg-surface transition-all duration-500 hover:shadow-2xl hover:shadow-button/5 md:flex-row dark:border-border-dark dark:bg-surface-dark">
                <div className="shrink-0 overflow-hidden bg-gray-200 md:w-72">
                  <img src={post.image} alt={post.title} loading="lazy" className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110 md:h-full" />
                </div>
                <div className="flex flex-col justify-center space-y-4 p-6 md:p-8">
                  <span className="w-fit rounded-full bg-button/10 px-3 py-1 text-[10px] font-bold tracking-widest text-button uppercase">{post.category}</span>
                  <h3 className="text-2xl font-black text-primaryHeading transition-colors group-hover:text-button dark:text-dark-heading">{post.title}</h3>
                  <p className="line-clamp-2 leading-relaxed text-text-muted dark:text-text-muted-dark">{post.excerpt}</p>
                  <div className="flex items-center gap-3 pt-2">
                    <img src={post.writer.avatar} alt="" className="h-8 w-8 rounded-full border border-button/30" />
                    <span className="text-sm font-bold text-primaryHeading dark:text-dark-heading">{post.writer.name}</span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center font-bold text-text-muted dark:text-text-muted-dark">لا توجد مقالات مطابقة لبحثك.</p>
      )}

      <Pagination page={current} pages={pages} onChange={changePage} />
    </section>
  )
}

export default AllPosts
