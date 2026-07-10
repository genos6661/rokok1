import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage.jsx'
import LazyImage from '../components/LazyImage.jsx'
import brands from '../data/brands.json'

export default function Brands() {
  const { lang, t } = useLanguage()
  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('brands.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('brands.heroTitle')}</h1>
          <p className="text-ink-300 mt-5 max-w-xl">{t('brands.heroDesc')}</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {brands.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="card-hover rounded-2xl overflow-hidden border border-ink-100 bg-white"
            >
              <LazyImage src={b.image} wrapperClassName="aspect-[4/3]" className="w-full h-full object-cover" />
              <div className="p-6">
                <img src={b.logo} alt={b.name} className="h-10 mb-4 rounded" />
                <h3 className="font-semibold text-xl text-ink-900 mb-2">{b.name}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{b.description[lang]}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
