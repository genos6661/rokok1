import React, { useState } from 'react'
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube, Send, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'

export default function Contact() {
  const { t } = useLanguage()
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div>
      <section className="relative pt-40 pb-20 bg-ink-950">
        <div className="container-x">
          <span className="text-gold-300 uppercase tracking-[0.3em] text-xs font-semibold">{t('contact.heroTag')}</span>
          <h1 className="text-white text-4xl md:text-6xl font-bold mt-4 max-w-2xl">{t('contact.heroTitle')}</h1>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-5 gap-14">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-ink-900 mb-8">{t('contact.formTitle')}</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input required placeholder={t('common.name')} className="w-full px-5 py-3.5 rounded-xl border border-ink-200 outline-none focus:border-gold-500 transition-colors" />
                <input required type="email" placeholder={t('common.email')} className="w-full px-5 py-3.5 rounded-xl border border-ink-200 outline-none focus:border-gold-500 transition-colors" />
              </div>
              <input placeholder={t('common.subject')} className="w-full px-5 py-3.5 rounded-xl border border-ink-200 outline-none focus:border-gold-500 transition-colors" />
              <textarea required rows={5} placeholder={t('common.message')} className="w-full px-5 py-3.5 rounded-xl border border-ink-200 outline-none focus:border-gold-500 transition-colors resize-none" />
              <button type="submit" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-medium text-sm bg-ink-900 text-white hover:bg-gold-600 transition-colors">
                <Send size={16} /> {t('common.sendMessage')}
              </button>
              {sent && (
                <div className="flex items-center gap-2 text-green-600 text-sm mt-2">
                  <CheckCircle2 size={16} /> Message sent successfully.
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-ink-900 mb-8">{t('contact.infoTitle')}</h2>
            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <MapPin className="text-gold-600 shrink-0" size={20} />
                <div>
                  <p className="font-medium text-ink-900 text-sm">{t('common.office')}</p>
                  <p className="text-sm text-ink-500">Jl. Sudirman Kav. 25, Jakarta Pusat, Indonesia</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="text-gold-600 shrink-0" size={20} />
                <div>
                  <p className="font-medium text-ink-900 text-sm">{t('common.factory')}</p>
                  <p className="text-sm text-ink-500">Kawasan Industri Kediri, Jawa Timur, Indonesia</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-gold-600 shrink-0" size={20} />
                <p className="text-sm text-ink-500">+62 21 5555 0100</p>
              </div>
              <div className="flex gap-4">
                <Mail className="text-gold-600 shrink-0" size={20} />
                <p className="text-sm text-ink-500">info@nusantaracig.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-ink-200 flex items-center justify-center hover:bg-ink-900 hover:text-white transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container-x mt-16">
          <div className="w-full aspect-[21/9] rounded-2xl bg-ink-100 flex items-center justify-center text-ink-400 text-sm">
            {t('contact.mapPlaceholder')}
          </div>
        </div>
      </section>
    </div>
  )
}
