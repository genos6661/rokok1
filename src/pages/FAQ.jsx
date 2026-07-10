import React from 'react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import Accordion from '../components/Accordion.jsx'
import faqData from '../data/faq.json'

export default function FAQ() {
  const { lang, t } = useLanguage()
  const items = faqData.map((f) => ({ q: f.q[lang], a: f.a[lang] }))

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('faq.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('faq.heroTitle')}</h1>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x max-w-3xl">
          <Accordion items={items} />
        </div>
      </section>
    </div>
  )
}
