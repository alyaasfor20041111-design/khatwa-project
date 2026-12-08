import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import PageHero from '../components/ui/PageHero'
import SearchBar from '../components/ui/SearchBar'
import PillTabs from '../components/ui/PillTabs'
import DashedCta from '../components/ui/DashedCta'
import Modal from '../components/ui/Modal'
import { audiences, faqs, helpArticles } from '../data/help'

const matches = (audience, text, filter, query) => (filter === 'all' || audience === 'all' || audience === filter) && (!query || text.toLowerCase().includes(query))

function HelpCenter() {
  const [query, setQuery] = useState('')
  const [audience, setAudience] = useState('all')
  const [article, setArticle] = useState(null)
  const q = query.trim().toLowerCase()

  const articles = helpArticles.filter((a) => matches(a.audience, `${a.title} ${a.summary} ${a.details.join(' ')}`, audience, q))
  const questions = faqs.filter((f) => matches(f.audience, `${f.question} ${f.answer}`, audience, q))

  return (
    <PageShell title="مركز المساعدة" width="max-w-6xl" className="space-y-8 md:space-y-12">
      <PageHero
        badge="الدعم الفني والارشاد المهني"
        title={
          <>
            كيف يمكن لـ <span className="text-button-hover dark:text-button">خطوة</span>
          </>
        }
        highlight="أن تساعدك اليوم؟"
      >
        <div className="mx-auto mt-8 w-full max-w-3xl">
          <SearchBar value={query} onChange={setQuery} placeholder="ابحث عن سؤال، موضوع، أو دليل ارشادي..." className="bg-white shadow-md dark:bg-input-dark" />
        </div>
        <PillTabs options={audiences} value={audience} onChange={setAudience} />
      </PageHero>

      {articles.length ? (
        <div className="flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {articles.map((item) => (
            <article key={item.title} className="group flex flex-col justify-between rounded-[2rem] border border-card bg-surface p-6 shadow-sm transition-all duration-500 hover:border-button/40 md:p-8 dark:border-border-dark dark:bg-surface-dark">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-transparent bg-icon/10 text-lg text-primaryHeading transition-transform group-hover:rotate-12 dark:border-button/20 dark:bg-card-dark dark:text-button">
                    <i className={`fa-solid ${item.icon}`} />
                  </div>
                  <h3 className="text-xl font-black text-primaryHeading transition-colors group-hover:text-button dark:text-dark-heading">{item.title}</h3>
                </div>
                <p className="text-sm leading-relaxed font-medium text-text-muted dark:text-text-muted-dark">{item.summary}</p>
              </div>
              <div className="mt-6">
                <button type="button" onClick={() => setArticle(item)} className="w-full cursor-pointer rounded-xl border border-card bg-input px-6 py-2.5 text-xs font-bold text-primaryHeading transition-all hover:bg-primaryHeading hover:text-white sm:w-auto dark:border-border-dark dark:bg-input-dark dark:text-button dark:hover:bg-button dark:hover:text-button-text-dark">
                  اقرأ المزيد
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="py-10 text-center font-bold text-text-muted dark:text-text-muted-dark">لا توجد نتائج مطابقة لبحثك.</p>
      )}

      <DashedCta
        title="ما زلت لم تجد إجابة وافية لاستفسارك؟"
        text="فريق السعادة والدعم الفني في منصة خطوة متواجد لخدمتك على مدار الساعة لحل كافة العقبات التي تواجه رحلتك المهنية."
        action="تواصل مع فريق الدعم الفني"
        to="/contact"
      />

      <section className="space-y-8 pt-6">
        <div className="space-y-3 text-center">
          <h2 className="text-2xl font-black text-primaryHeading md:text-4xl dark:text-dark-heading">الأسئلة الشائعة وميثاق الاستخدام</h2>
          <p className="mx-auto max-w-2xl text-sm font-medium text-text-muted md:text-base dark:text-text-muted-dark">إجابات سريعة ومباشرة حول آليات الفوترة، حماية الحقوق، والسياسات العامة للمنصة.</p>
        </div>
        <PillTabs options={audiences} value={audience} onChange={setAudience} />
        <div className="mx-auto max-w-4xl space-y-4">
          {questions.map((faq, i) => (
            <details key={faq.question} open={i === 0} className="group rounded-2xl border border-card bg-surface p-5 transition-all duration-300 dark:border-border-dark dark:bg-surface-dark">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-base font-bold text-primaryHeading select-none md:text-lg dark:text-dark-heading">
                <span>{faq.question}</span>
                <i className="fa-solid fa-chevron-down text-sm text-primaryHeading transition-transform duration-300 group-open:rotate-180 dark:text-button" />
              </summary>
              <p className="mt-4 border-t border-card pt-4 text-sm leading-relaxed text-text-muted md:text-base dark:border-border-dark dark:text-text-muted-dark">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <Modal open={Boolean(article)} onClose={() => setArticle(null)} title={article?.title}>
        <div className="space-y-4 text-sm leading-relaxed font-medium text-text-muted md:text-base dark:text-text-muted-dark">
          {article?.details.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/contact" className="inline-flex w-full items-center justify-center rounded-xl bg-primaryHeading px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.02] active:scale-95 sm:w-auto dark:bg-button dark:text-button-text-dark">
            تواصل مع الدعم الفني المباشر
          </Link>
        </div>
      </Modal>
    </PageShell>
  )
}

export default HelpCenter
