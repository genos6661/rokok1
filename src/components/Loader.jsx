import React from 'react'

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] bg-ink-950 flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 loader-spin" />
      <p className="text-gold-300 text-xs tracking-[0.3em] uppercase">Loading</p>
    </div>
  )
}
