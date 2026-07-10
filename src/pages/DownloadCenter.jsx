import React from 'react'
import { FileText, Download } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import downloads from '../data/downloads.json'

export default function DownloadCenter() {
  const { lang, t } = useLanguage()
  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('download.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('download.heroTitle')}</h1>
          <p className="text-ink-300 mt-5 max-w-xl">{t('download.heroDesc')}</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {downloads.map((d) => (
            <div key={d.id} className="card-hover p-7 rounded-2xl border border-ink-100 bg-white flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-5">
                <FileText className="text-ink-900" size={22} />
              </div>
              <p className="text-xs text-gold-600 font-medium uppercase mb-1">{d.category}</p>
              <h3 className="font-semibold text-ink-900 mb-2 flex-1">{d.title[lang]}</h3>
              <p className="text-xs text-ink-400 mb-5">{d.size}</p>
              <a href={d.file} className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-gold-600 transition-colors">
                <Download size={16} /> {t('common.download')}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
