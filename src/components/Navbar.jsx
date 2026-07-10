import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Globe, ChevronDown, ShoppingBag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../hooks/useLanguage.jsx'

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const mainLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/products', label: t('nav.products') },
    { to: '/brands', label: t('nav.brands') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/news', label: t('nav.news') },
  ]

  const moreLinks = [
    { to: '/career', label: t('nav.career') },
    { to: '/csr', label: t('nav.csr') },
    { to: '/sustainability', label: t('nav.sustainability') },
    { to: '/certification', label: t('nav.certification') },
    { to: '/board-of-directors', label: t('nav.boardOfDirectors') },
    { to: '/public-information', label: t('nav.publicInfo') },
    { to: '/download-center', label: t('nav.downloadCenter') },
    { to: '/faq', label: t('nav.faq') },
  ]

  const linkCls = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      scrolled || open ? (isActive ? 'text-gold-600' : 'text-ink-800 hover:text-gold-600') : (isActive ? 'text-gold-300' : 'text-white hover:text-gold-300')
    }`

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-light shadow-sm py-3' : 'py-5'}`}>
      <div className="container-x flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-serif font-bold ${scrolled ? 'bg-ink-900 text-gold-400' : 'bg-white/10 text-gold-300 border border-white/30'}`}>
            N
          </div>
          <span className={`font-bold tracking-tight text-lg ${scrolled ? 'text-ink-900' : 'text-white'}`}>
            Nusantara<span className="text-gold-500">Cig</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {mainLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
          <div className="relative group">
            <button className={`flex items-center gap-1 text-sm font-medium ${scrolled ? 'text-ink-800 hover:text-gold-600' : 'text-white hover:text-gold-300'}`}>
              More <ChevronDown size={14} />
            </button>
            <div className="absolute top-full right-0 pt-4 hidden group-hover:block">
              <div className="bg-white rounded-xl shadow-2xl border border-ink-100 py-3 w-56">
                {moreLinks.map((l) => (
                  <Link key={l.to} to={l.to} className="block px-5 py-2.5 text-sm text-ink-700 hover:bg-ink-50 hover:text-gold-600 transition-colors">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleLang}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${scrolled ? 'border-ink-300 text-ink-700 hover:border-gold-500' : 'border-white/40 text-white hover:border-gold-300'}`}
          >
            <Globe size={13} /> {lang.toUpperCase()}
          </button>
          <Link
            to="/coming-soon"
            className="flex items-center gap-2 bg-gold-gradient text-ink-900 text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            <ShoppingBag size={15} /> {t('nav.onlineStore')}
          </Link>
        </div>

        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? (
            <X size={26} className="text-ink-900" />
          ) : (
            <Menu size={26} className={scrolled ? 'text-ink-900' : 'text-white'} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white overflow-hidden mt-4 shadow-xl"
          >
            <div className="container-x py-6 flex flex-col gap-1">
              {[...mainLinks, ...moreLinks].map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-ink-100 text-ink-800 font-medium"
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="flex items-center justify-between mt-4">
                <button onClick={toggleLang} className="flex items-center gap-1.5 text-sm font-semibold text-ink-700">
                  <Globe size={15} /> {lang === 'id' ? 'Bahasa Indonesia' : 'English'}
                </button>
                <Link to="/coming-soon" onClick={() => setOpen(false)} className="bg-gold-gradient text-ink-900 text-sm font-semibold px-5 py-2.5 rounded-full">
                  {t('nav.onlineStore')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
