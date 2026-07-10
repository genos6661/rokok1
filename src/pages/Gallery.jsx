import React, { useState, useMemo } from 'react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import LazyImage from '../components/LazyImage.jsx'
import galleryData from '../data/gallery.json'

export default function Gallery() {
  const { lang, t } = useLanguage()
  const categories = ['All', ...new Set(galleryData.map((g) => g.category))]
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? galleryData : galleryData.filter((g) => g.category === active)),
    [active]
  )

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('gallery.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('gallery.heroTitle')}</h1>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  active === c ? 'bg-ink-900 text-white border-ink-900' : 'border-ink-200 text-ink-600 hover:border-gold-500'
                }`}
              >
                {c === 'All' ? t('common.all') : c}
              </button>
            ))}
          </div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filtered.map((g) => (
              <div key={g.id} className="break-inside-avoid rounded-xl overflow-hidden group relative">
                <LazyImage src={g.image} alt={g.caption[lang]} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white text-sm font-medium">{g.caption[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
