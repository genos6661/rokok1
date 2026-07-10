import React, { useState, useMemo } from 'react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Accordion from '../components/Accordion.jsx'
import products from '../data/products.json'
import { Info } from 'lucide-react'

export default function Products() {
  const { lang, t } = useLanguage()
  const categories = ['All', ...new Set(products.map((p) => p.category))]
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? products : products.filter((p) => p.category === active)),
    [active]
  )

  const faqItems = products[0].faq.map((f) => ({ q: f.q[lang], a: f.a[lang] }))

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('products.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('products.heroTitle')}</h1>
          <p className="text-ink-300 mt-5 max-w-xl">{t('products.heroDesc')}</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <div className="flex items-center gap-3 bg-gold-50 border border-gold-200 text-gold-800 rounded-xl p-4 mb-12 text-sm">
            <Info size={18} className="shrink-0" />
            {t('products.notice')}
          </div>

          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  active === c ? 'bg-ink-900 text-white border-ink-900' : 'border-ink-200 text-ink-600 hover:border-gold-500'
                }`}
              >
                {c === 'All' ? t('products.filterAll') : c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50">
        <div className="container-x max-w-3xl">
          <SectionTitle tag="FAQ" title={t('products.faqTitle')} />
          <Accordion items={faqItems} />
        </div>
      </section>
    </div>
  )
}
