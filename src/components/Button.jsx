import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Button({ to, href, onClick, children, variant = 'primary', icon = true, className = '', type = 'button' }) {
  const base = 'inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 group'
  const variants = {
    primary: 'bg-ink-900 text-white hover:bg-gold-600',
    gold: 'bg-gold-gradient text-ink-900 hover:opacity-90 shadow-lg shadow-gold-500/20',
    outline: 'border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white',
    outlineLight: 'border border-white/60 text-white hover:bg-white hover:text-ink-900',
    ghost: 'text-ink-900 hover:text-gold-600',
  }
  const cls = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {icon && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
  if (to) return <Link to={to} className={cls}>{content}</Link>
  if (href) return <a href={href} className={cls}>{content}</a>
  return <button type={type} onClick={onClick} className={cls}>{content}</button>
}
