import React, { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import NewsCard from '../components/NewsCard.jsx'
import news from '../data/news.json'

const PAGE_SIZE = 6

export default function News() {
  const { lang, t } = useLanguage()
  const categories = ['All', ...new Set(news.map((n) => n.category))]
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return news.filter((n) => {
      const matchCat = active === 'All' || n.category === active
      const matchQuery = n.title[lang].toLowerCase().includes(query.toLowerCase())
      return matchCat && matchQuery
    })
  }, [active, query, lang])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('news.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('news.heroTitle')}</h1>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="flex flex-wrap gap-3">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => { setActive(c); setPage(1); }}
                  className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                    active === c ? 'bg-ink-900 text-white border-ink-900' : 'border-ink-200 text-ink-600 hover:border-gold-500'
                  }`}
                >
                  {c === 'All' ? t('common.all') : c}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder={t('news.searchPlaceholder')}
                className="w-full pl-11 pr-4 py-2.5 rounded-full border border-ink-200 text-sm outline-none focus:border-gold-500 transition-colors"
              />
            </div>
          </div>

          {paginated.length === 0 ? (
            <p className="text-center text-ink-400 py-20">No articles found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((n) => <NewsCard key={n.id} article={n} />)}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-14">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                    page === i + 1 ? 'bg-gold-gradient text-ink-900' : 'border border-ink-200 text-ink-600 hover:border-gold-500'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
