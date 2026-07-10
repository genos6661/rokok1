import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Briefcase, Calendar } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import jobs from '../data/jobs.json'

export default function Career() {
  const { lang, t } = useLanguage()
  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('career.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('career.heroTitle')}</h1>
          <p className="text-ink-300 mt-5 max-w-xl">{t('career.heroDesc')}</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x max-w-4xl space-y-5">
          {jobs.map((job) => (
            <div key={job.id} className="card-hover flex flex-col md:flex-row md:items-center justify-between gap-6 p-7 rounded-2xl border border-ink-100 bg-white">
              <div>
                <span className="text-xs font-semibold text-gold-600 uppercase tracking-wide">{job.department}</span>
                <h3 className="text-xl font-semibold text-ink-900 mt-1 mb-3">{job.title[lang]}</h3>
                <p className="text-sm text-ink-500 max-w-xl mb-4">{job.description[lang]}</p>
                <div className="flex flex-wrap gap-5 text-xs text-ink-500">
                  <span className="flex items-center gap-1.5"><MapPin size={14} /> {job.location}</span>
                  <span className="flex items-center gap-1.5"><Briefcase size={14} /> {job.type}</span>
                  <span className="flex items-center gap-1.5"><Calendar size={14} /> {t('career.deadline')}: {job.deadline}</span>
                </div>
              </div>
              <Link to="/coming-soon" className="shrink-0 inline-flex items-center justify-center px-7 py-3 rounded-full font-medium text-sm bg-ink-900 text-white hover:bg-gold-600 transition-colors">
                {t('common.apply')}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
