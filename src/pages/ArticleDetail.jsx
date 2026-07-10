import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronLeft, Clock, User, Calendar } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { formatDate } from '../utils/format.js'
import LazyImage from '../components/LazyImage.jsx'
import NewsCard from '../components/NewsCard.jsx'
import news from '../data/news.json'
import NotFound from './NotFound.jsx'

export default function ArticleDetail() {
  const { slug } = useParams()
  const { lang, t } = useLanguage()
  const article = news.find((n) => n.slug === slug)

  if (!article) return <NotFound />

  const related = news.filter((n) => n.id !== article.id).slice(0, 3)

  return (
    <div>
      <section className="relative h-[50vh] min-h-[380px] flex items-end overflow-hidden">
        <LazyImage src={article.image} wrapperClassName="absolute inset-0 w-full h-full" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent" />
        <div className="relative z-10 container-x pb-14">
          <span className="text-gold-300 uppercase tracking-wider text-xs font-semibold">{article.category}</span>
          <h1 className="text-white text-3xl md:text-5xl font-bold mt-3 max-w-3xl leading-tight">{article.title[lang]}</h1>
        </div>
      </section>

      <div className="container-x py-16 max-w-3xl">
        <Link to="/news" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-gold-600 mb-8">
          <ChevronLeft size={16} /> {t('article.back')}
        </Link>

        <div className="flex flex-wrap items-center gap-6 text-sm text-ink-500 mb-10 pb-8 border-b border-ink-100">
          <span className="flex items-center gap-2"><User size={15} /> {t('article.by')} {article.author}</span>
          <span className="flex items-center gap-2"><Calendar size={15} /> {formatDate(article.date, lang)}</span>
          <span className="flex items-center gap-2"><Clock size={15} /> {article.readingTime} {t('article.readingTime')}</span>
        </div>

        <p className="text-lg text-ink-700 leading-relaxed mb-10">{article.content[lang]}</p>

        <div className="grid grid-cols-2 gap-4 mb-10">
          {article.gallery.map((g, i) => (
            <LazyImage key={i} src={g} wrapperClassName="rounded-2xl aspect-[4/3]" className="w-full h-full object-cover" />
          ))}
        </div>
      </div>

      <div className="container-x pb-24">
        <h2 className="text-2xl font-bold text-ink-900 mb-8">{t('common.relatedArticle')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((n) => <NewsCard key={n.id} article={n} />)}
        </div>
      </div>
    </div>
  )
}
