import React from 'react'
import { Compass } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import Button from '../components/Button.jsx'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-32">
      <div className="container-x text-center max-w-lg mx-auto">
        <div className="w-24 h-24 rounded-full bg-ink-50 flex items-center justify-center mx-auto mb-8">
          <Compass className="text-gold-500" size={40} />
        </div>
        <h1 className="text-8xl font-bold text-ink-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-ink-900 mb-3">{t('notFound.title')}</h2>
        <p className="text-ink-500 mb-10">{t('notFound.desc')}</p>
        <Button to="/" variant="primary">{t('common.backHome')}</Button>
      </div>
    </div>
  )
}
