import React, { createContext, useContext, useState, useEffect } from 'react'
import id from '../locales/id.json'
import en from '../locales/en.json'

const dictionaries = { id, en }
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'id')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = (key) => {
    const parts = key.split('.')
    let val = dictionaries[lang]
    for (const p of parts) {
      val = val?.[p]
    }
    return val ?? key
  }

  const toggleLang = () => setLang((prev) => (prev === 'id' ? 'en' : 'id'))

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
