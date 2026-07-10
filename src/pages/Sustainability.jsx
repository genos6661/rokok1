import React from 'react'
import { Leaf, Users, Scale } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import LazyImage from '../components/LazyImage.jsx'

export default function Sustainability() {
  const { t } = useLanguage()
  const pillars = [
    { icon: Leaf, title: t('sustainability.environmental'), desc: t('sustainability.environmentalDesc'), img: 'https://picsum.photos/seed/esg1/700/500' },
    { icon: Users, title: t('sustainability.social'), desc: t('sustainability.socialDesc'), img: 'https://picsum.photos/seed/esg2/700/500' },
    { icon: Scale, title: t('sustainability.governance'), desc: t('sustainability.governanceDesc'), img: 'https://picsum.photos/seed/esg3/700/500' },
  ]

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('sustainability.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('sustainability.heroTitle')}</h1>
          <p className="text-ink-300 mt-5 max-w-xl">{t('sustainability.heroDesc')}</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x space-y-20">
          {pillars.map((p, i) => (
            <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-center`}>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <LazyImage src={p.img} wrapperClassName="rounded-2xl aspect-[4/3]" className="w-full h-full object-cover" />
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center mb-6">
                  <p.icon className="text-ink-900" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-ink-900 mb-4">{p.title}</h2>
                <p className="text-ink-500 leading-relaxed text-lg">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
