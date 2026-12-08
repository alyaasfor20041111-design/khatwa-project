import { useState } from 'react'
import PageShell from '../components/layout/PageShell'
import PageHero from '../components/ui/PageHero'
import Lead from '../components/ui/Lead'
import PillNav from '../components/ui/PillNav'
import SearchBar from '../components/ui/SearchBar'
import DashedCta from '../components/ui/DashedCta'
import BlogPreview from '../components/sections/BlogPreview'
import FirstJob from './blog/FirstJob'
import FeaturedGuide from './blog/FeaturedGuide'
import PeopleSection from '../components/sections/PeopleSection'
import AllPosts from './blog/AllPosts'
import { blogSections, posts, writers } from '../data/blog'

function Blog() {
  const [query, setQuery] = useState('')
  const term = query.trim()
  const results = term ? posts.filter((post) => `${post.title} ${post.category} ${post.excerpt}`.includes(term)) : posts

  return (
    <PageShell title="المدونة" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <PageHero badge="أحدث المقالات والنصائح المهنية" title="المدونة" highlight="خطوة نحو المستقبل">
        <Lead>
          ابقَ على اطلاع دائم بأحدث النصائح التوظيفية، استراتيجيات المقابلات، وقصص النجاح المهني لتكون دائماً{' '}
          <span className="font-bold text-primaryHeading italic dark:text-button">خطوة</span> للأمام.
        </Lead>
      </PageHero>

      <div className="space-y-8">
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={() => document.getElementById('posts')?.scrollIntoView({ behavior: 'smooth' })}
          placeholder="ابحث عن نصيحة مهنية أو مقال محدد..."
        />
        <PillNav items={blogSections} />
      </div>

      <DashedCta title="هل تود المساهمة في مدونتنا؟" text="نحن دائماً نبحث عن خبراء ومبدعين لمشاركة تجاربهم المهنية مع مجتمع خطوة." action="أرسل مقالك الآن" to="/contact" />

      <FirstJob />
      <BlogPreview id="featured" line="h-[1px] bg-gradient-to-l from-button/40 to-transparent" className="border-t border-card py-12 md:py-20 dark:border-border-dark" />
      <FeaturedGuide />
      <PeopleSection id="writers" title="أهم" highlight="كتاب المدونة" people={writers} />
      <AllPosts key={term} posts={results} />
    </PageShell>
  )
}

export default Blog
