import React from 'react'
import { FileText, Download } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import downloads from '../data/downloads.json'
import news from '../data/news.json'

export default function PublicInformation() {
  const { lang, t } = useLanguage()
  const pressReleases = news.slice(0, 4)

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('publicInfo.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('publicInfo.heroTitle')}</h1>
          <p className="text-ink-300 mt-5 max-w-xl">{t('publicInfo.heroDesc')}</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold text-ink-900 mb-8">Documents</h2>
            <div className="space-y-4">
              {downloads.map((d) => (
                <div key={d.id} className="flex items-center justify-between p-5 rounded-xl border border-ink-100 hover:border-gold-400 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-ink-50 flex items-center justify-center">
                      <FileText size={20} className="text-gold-600" />
                    </div>
                    <div>
                      <p className="font-medium text-ink-900 text-sm">{d.title[lang]}</p>
                      <p className="text-xs text-ink-400">{d.category} • {d.size}</p>
                    </div>
                  </div>
                  <a href={d.file} className="p-2.5 rounded-full hover:bg-gold-50 text-ink-700 hover:text-gold-600 transition-colors">
                    <Download size={18} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-ink-900 mb-8">Press Release</h2>
            <div className="space-y-4">
              {pressReleases.map((n) => (
                <a key={n.id} href={`/news/${n.slug}`} className="block p-5 rounded-xl border border-ink-100 hover:border-gold-400 transition-colors">
                  <p className="text-xs text-gold-600 font-medium uppercase mb-1">{n.category}</p>
                  <p className="font-medium text-ink-900 text-sm">{n.title[lang]}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
