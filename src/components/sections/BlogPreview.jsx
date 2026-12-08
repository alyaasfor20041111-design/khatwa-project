import BlogCard from '../cards/BlogCard'
import SectionTitle from '../ui/SectionTitle'
import { featuredPosts } from '../../data/blog'

function BlogPreview({ id, line, className = 'py-12 md:py-20' }) {
  return (
    <section id={id} className={`scroll-mt-44 ${className}`}>
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionTitle title="مدونتنا:" highlight="طريقك للنجاح المهني" line={line} />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogPreview
