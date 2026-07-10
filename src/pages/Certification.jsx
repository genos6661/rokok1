import React from 'react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import certifications from '../data/certifications.json'
import awards from '../data/awards.json'
import LazyImage from '../components/LazyImage.jsx'

export default function Certification() {
  const { lang, t } = useLanguage()
  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('certification.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('certification.heroTitle')}</h1>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle tag="" title={t('certification.isoTitle')} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((c) => (
              <div key={c.id} className="card-hover text-center p-8 rounded-2xl border border-ink-100">
                <img src={c.logo} alt={c.name} className="w-20 h-20 mx-auto mb-5 rounded-full" />
                <h3 className="font-semibold text-ink-900">{c.name}</h3>
                <p className="text-xs text-ink-500 mt-1">{c.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50">
        <div className="container-x">
          <SectionTitle tag="" title={t('certification.awardsTitle')} />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {awards.map((a) => (
              <div key={a.id} className="card-hover bg-white text-center p-6 rounded-2xl border border-ink-100">
                <LazyImage src={a.image} wrapperClassName="w-20 h-20 mx-auto mb-4 rounded-full" className="w-full h-full object-cover" />
                <p className="font-medium text-sm text-ink-900">{a.title[lang]}</p>
                <p className="text-xs text-gold-600 mt-1">{a.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
