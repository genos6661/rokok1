import React, { useState } from 'react'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage.jsx'
import LazyImage from '../components/LazyImage.jsx'
import board from '../data/board.json'

export default function BoardOfDirectors() {
  const { lang, t } = useLanguage()
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('board.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('board.heroTitle')}</h1>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {board.map((b) => (
            <button key={b.id} onClick={() => setSelected(b)} className="card-hover text-left rounded-2xl overflow-hidden border border-ink-100 bg-white group">
              <LazyImage src={b.photo} wrapperClassName="aspect-[4/5]" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="p-5">
                <h3 className="font-semibold text-ink-900">{b.name}</h3>
                <p className="text-xs text-gold-600 mt-1">{b.role[lang]}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink-950/80 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full grid grid-cols-1 sm:grid-cols-2 overflow-hidden relative"
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 z-10 bg-white/80 rounded-full p-2">
                <X size={18} />
              </button>
              <LazyImage src={selected.photo} wrapperClassName="aspect-[4/5] sm:aspect-auto sm:h-full" className="w-full h-full object-cover" />
              <div className="p-8">
                <h3 className="text-2xl font-bold text-ink-900 mb-1">{selected.name}</h3>
                <p className="text-gold-600 text-sm font-medium mb-5">{selected.role[lang]}</p>
                <p className="text-sm text-ink-500 leading-relaxed">{selected.bio[lang]}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
