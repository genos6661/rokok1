import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail, Send } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="container-x pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center font-serif font-bold bg-white/10 text-gold-300 border border-white/20">N</div>
              <span className="font-bold text-lg text-white">Nusantara<span className="text-gold-500">Cig</span></span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-ink-400">{t('footer.desc')}</p>
            <div className="flex items-center gap-3 mt-6">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-ink-900 transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/products" className="hover:text-gold-400 transition-colors">{t('nav.products')}</Link></li>
              <li><Link to="/career" className="hover:text-gold-400 transition-colors">{t('nav.career')}</Link></li>
              <li><Link to="/csr" className="hover:text-gold-400 transition-colors">{t('nav.csr')}</Link></li>
              <li><Link to="/contact" className="hover:text-gold-400 transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">{t('footer.company')}</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/board-of-directors" className="hover:text-gold-400 transition-colors">{t('nav.boardOfDirectors')}</Link></li>
              <li><Link to="/public-information" className="hover:text-gold-400 transition-colors">{t('nav.publicInfo')}</Link></li>
              <li><Link to="/sustainability" className="hover:text-gold-400 transition-colors">{t('nav.sustainability')}</Link></li>
              <li><Link to="/certification" className="hover:text-gold-400 transition-colors">{t('nav.certification')}</Link></li>
              <li><Link to="/download-center" className="hover:text-gold-400 transition-colors">{t('nav.downloadCenter')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">{t('footer.newsletterTitle')}</h4>
            <p className="text-sm text-ink-400 mb-4">{t('footer.newsletterDesc')}</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center bg-white/5 border border-white/15 rounded-full overflow-hidden pr-1">
              <input type="email" placeholder={t('footer.newsletterPlaceholder')} className="bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-ink-500 outline-none w-full" />
              <button className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center shrink-0">
                <Send size={14} className="text-ink-900" />
              </button>
            </form>
            <div className="mt-6 space-y-2 text-sm text-ink-400">
              <div className="flex items-center gap-2"><MapPin size={14} className="text-gold-500 shrink-0" /> Kediri, Jawa Timur</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-gold-500 shrink-0" /> +62 21 5555 0100</div>
              <div className="flex items-center gap-2"><Mail size={14} className="text-gold-500 shrink-0" /> info@nusantaracig.com</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ink-500">
          <p>&copy; {new Date().getFullYear()} Nusantara Cigarette Group. {t('footer.copyright')}</p>
          <div className="flex items-center gap-6">
            <Link to="#" className="hover:text-gold-400">{t('footer.privacy')}</Link>
            <Link to="#" className="hover:text-gold-400">{t('footer.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
