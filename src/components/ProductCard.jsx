import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.jsx'
import LazyImage from './LazyImage.jsx'

export default function ProductCard({ product }) {
  const { lang, t } = useLanguage()
  return (
    <div className="card-hover bg-white rounded-2xl overflow-hidden border border-ink-100 group">
      <div className="relative">
        <LazyImage
          src={product.image}
          alt={product.name}
          wrapperClassName="aspect-[4/5]"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <span className="absolute top-4 left-4 bg-white/90 text-ink-900 text-xs px-3 py-1 rounded-full font-medium">
          {product.category}
        </span>
      </div>
      <div className="p-6">
        <p className="text-xs text-gold-600 tracking-widest uppercase mb-1">{product.sku}</p>
        <h3 className="font-semibold text-lg text-ink-900 mb-2">{product.name}</h3>
        <p className="text-sm text-ink-500 line-clamp-2 mb-5">{product.shortDescription[lang]}</p>
        <Link
          to={`/products/${product.id}`}
          className="text-sm font-medium text-ink-900 border-b border-gold-500 pb-0.5 hover:text-gold-600 transition-colors"
        >
          {t('common.viewDetail')}
        </Link>
      </div>
    </div>
  )
}
