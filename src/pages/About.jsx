import React from 'react'
import { motion } from 'framer-motion'
import { Target, Eye, HeartHandshake, Users, Sparkles, ShieldCheck, Factory, Cog, ClipboardCheck } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import LazyImage from '../components/LazyImage.jsx'
import timeline from '../data/timeline.json'

const values = [
  { icon: ShieldCheck, id: 'Integritas', en: 'Integrity' },
  { icon: Sparkles, id: 'Inovasi', en: 'Innovation' },
  { icon: HeartHandshake, id: 'Kolaborasi', en: 'Collaboration' },
  { icon: Users, id: 'Kepedulian', en: 'Care' },
]

const processSteps = [
  { id: 'Seleksi Bahan Baku', en: 'Raw Material Selection' },
  { id: 'Perajangan & Fermentasi', en: 'Cutting & Fermentation' },
  { id: 'Pencampuran Saus & Rempah', en: 'Sauce & Spice Blending' },
  { id: 'Proses Produksi Otomatis', en: 'Automated Production' },
  { id: 'Quality Control', en: 'Quality Control' },
  { id: 'Pengemasan', en: 'Packaging' },
]

export default function About() {
  const { lang, t } = useLanguage()

  return (
    <div>
      <section className="relative h-[60vh] min-h-[420px] flex items-center overflow-hidden">
        <LazyImage src="https://images.unsplash.com/photo-1590959651373-a3db0f38a961?w=1800&q=80" wrapperClassName="absolute inset-0 w-full h-full" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-ink-950/70" />
        <div className="relative z-10 container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('about.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('about.heroTitle')}</h1>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <SectionTitle tag={t('about.overviewTag')} title={t('about.overviewTitle')} desc={t('about.overviewDesc')} />
          <div className="grid grid-cols-2 gap-4">
            <LazyImage src="https://picsum.photos/seed/about1/600/750" wrapperClassName="rounded-2xl col-span-1 row-span-2" className="w-full h-full object-cover" />
            <LazyImage src="https://picsum.photos/seed/about2/600/360" wrapperClassName="rounded-2xl" className="w-full h-full object-cover" />
            <LazyImage src="https://picsum.photos/seed/about3/600/360" wrapperClassName="rounded-2xl" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50">
        <div className="container-x">
          <SectionTitle tag={t('about.historyTag')} title={t('about.historyTitle')} align="center" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="card-hover bg-white p-6 rounded-2xl border border-ink-100"
              >
                <span className="text-gold-600 font-bold text-2xl">{item.year}</span>
                <p className="text-sm text-ink-500 mt-3 leading-relaxed">{item[lang]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-950">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-10 rounded-2xl border border-white/10 bg-white/5">
            <Eye className="text-gold-400 mb-6" size={36} />
            <h3 className="text-2xl font-bold text-white mb-4">{t('about.visionTitle')}</h3>
            <p className="text-ink-300 leading-relaxed">{t('about.vision')}</p>
          </div>
          <div className="p-10 rounded-2xl border border-white/10 bg-white/5">
            <Target className="text-gold-400 mb-6" size={36} />
            <h3 className="text-2xl font-bold text-white mb-4">{t('about.missionTitle')}</h3>
            <ul className="space-y-3 text-ink-300">
              {[t('about.mission1'), t('about.mission2'), t('about.mission3'), t('about.mission4')].map((m, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-gold-500 font-bold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed">{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle tag={t('about.valuesTag')} title={t('about.valuesTitle')} align="center" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-ink-50 card-hover">
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-5">
                  <v.icon className="text-ink-900" size={26} />
                </div>
                <p className="font-semibold text-ink-900">{lang === 'id' ? v.id : v.en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <LazyImage src="https://picsum.photos/seed/culture1/900/650" wrapperClassName="rounded-2xl order-2 lg:order-1" className="w-full h-full object-cover" />
          <div className="order-1 lg:order-2">
            <SectionTitle tag={t('about.cultureTag')} title={t('about.cultureTitle')} desc={t('about.cultureDesc')} />
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <SectionTitle tag={t('about.factoryTag')} title={t('about.factoryTitle')} desc={t('about.factoryDesc')} />
          <div className="grid grid-cols-3 gap-4">
            {['factoryA1', 'factoryA2', 'factoryA3', 'factoryA4', 'factoryA5', 'factoryA6'].map((s, i) => (
              <LazyImage key={i} src={`https://picsum.photos/seed/${s}/400/400`} wrapperClassName="rounded-xl aspect-square" className="w-full h-full object-cover" />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-950">
        <div className="container-x">
          <SectionTitle tag={t('about.processTag')} title={t('about.processTitle')} align="center" light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="p-8 rounded-2xl border border-white/10 bg-white/5 flex items-start gap-4">
                <span className="text-3xl font-bold text-gold-500 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <Cog className="text-gold-300 mb-3" size={20} />
                  <p className="text-white font-medium">{step[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <LazyImage src="https://picsum.photos/seed/quality1/900/650" wrapperClassName="rounded-2xl" className="w-full h-full object-cover" />
          <div>
            <SectionTitle tag={t('about.qualityTag')} title={t('about.qualityTitle')} desc={t('about.qualityDesc')} />
            <div className="flex items-center gap-4">
              <ClipboardCheck className="text-gold-600" size={28} />
              <Factory className="text-gold-600" size={28} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
