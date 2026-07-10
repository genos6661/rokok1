import React from 'react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import LazyImage from '../components/LazyImage.jsx'
import csrPrograms from '../data/csr.json'
import gallery from '../data/gallery.json'

export default function CSR() {
  const { lang, t } = useLanguage()
  const csrGallery = gallery.filter((g) => g.category === 'CSR').slice(0, 8)

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('csr.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('csr.heroTitle')}</h1>
          <p className="text-ink-300 mt-5 max-w-xl">{t('csr.heroDesc')}</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle tag="" title={t('csr.programsTitle')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {csrPrograms.map((p) => (
              <div key={p.id} className="card-hover rounded-2xl overflow-hidden border border-ink-100">
                <LazyImage src={p.image} wrapperClassName="aspect-[16/10]" className="w-full h-full object-cover" />
                <div className="p-7">
                  <h3 className="font-semibold text-xl text-ink-900 mb-3">{p.title[lang]}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{p.desc[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50">
        <div className="container-x">
          <SectionTitle tag={t('gallery.heroTag')} title={t('gallery.heroTitle')} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {csrGallery.map((g) => (
              <LazyImage key={g.id} src={g.image} wrapperClassName="rounded-xl aspect-square" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
