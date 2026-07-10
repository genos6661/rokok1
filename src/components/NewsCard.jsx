import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { formatDate } from '../utils/format.js'
import LazyImage from './LazyImage.jsx'
import { Clock } from 'lucide-react'

export default function NewsCard({ article }) {
  const { lang, t } = useLanguage()
  return (
    <Link to={`/news/${article.slug}`} className="card-hover block bg-white rounded-2xl overflow-hidden border border-ink-100 group">
      <LazyImage
        src={article.image}
        alt={article.title[lang]}
        wrapperClassName="aspect-[16/10]"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-ink-400 mb-3">
          <span className="text-gold-600 font-semibold uppercase tracking-wide">{article.category}</span>
          <span>•</span>
          <span>{formatDate(article.date, lang)}</span>
        </div>
        <h3 className="font-semibold text-lg text-ink-900 mb-2 leading-snug group-hover:text-gold-600 transition-colors line-clamp-2">
          {article.title[lang]}
        </h3>
        <p className="text-sm text-ink-500 line-clamp-2 mb-4">{article.excerpt[lang]}</p>
        <div className="flex items-center gap-1.5 text-xs text-ink-400">
          <Clock size={13} /> {article.readingTime} {t('article.readingTime')}
        </div>
      </div>
    </Link>
  )
}
