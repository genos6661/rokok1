import React from 'react'
import { motion } from 'framer-motion'

export default function SectionTitle({ tag, title, desc, align = 'left', light = false }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`flex flex-col ${alignment} max-w-2xl mb-14`}
    >
      {tag && (
        <span className={`uppercase text-xs tracking-[0.25em] font-semibold mb-3 ${light ? 'text-gold-300' : 'text-gold-600'}`}>
          {tag}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${light ? 'text-white' : 'text-ink-900'}`}>
        {title}
      </h2>
      {desc && <p className={`mt-5 text-base md:text-lg leading-relaxed ${light ? 'text-ink-200' : 'text-ink-500'}`}>{desc}</p>}
    </motion.div>
  )
}
