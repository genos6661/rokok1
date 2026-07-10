import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import Button from '../components/Button.jsx'

function getTimeLeft() {
  const target = new Date()
  target.setDate(target.getDate() + 45)
  const now = new Date()
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function ComingSoon() {
  const { t } = useLanguage()
  const [time, setTime] = useState(getTimeLeft())

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(interval)
  }, [])

  const units = [
    { value: time.days, label: t('comingSoon.days') },
    { value: time.hours, label: t('comingSoon.hours') },
    { value: time.minutes, label: t('comingSoon.minutes') },
    { value: time.seconds, label: t('comingSoon.seconds') },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-950 relative overflow-hidden py-32">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_0%,#c19626,transparent_60%)]" />
      <div className="relative z-10 container-x text-center max-w-2xl mx-auto">
        <div className="w-24 h-24 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="text-ink-900" size={40} />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-5">{t('comingSoon.title')}</h1>
        <p className="text-ink-300 mb-12 text-lg">{t('comingSoon.desc')}</p>

        <div className="grid grid-cols-4 gap-4 mb-14 max-w-md mx-auto">
          {units.map((u, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl py-5">
              <div className="text-3xl font-bold text-gradient-gold">{String(u.value).padStart(2, '0')}</div>
              <div className="text-[10px] text-ink-400 uppercase tracking-wider mt-1">{u.label}</div>
            </div>
          ))}
        </div>

        <Button to="/" variant="gold">{t('comingSoon.back')}</Button>
      </div>
    </div>
  )
}
