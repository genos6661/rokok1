import React, { useState } from 'react'

export default function LazyImage({ src, alt = '', className = '', wrapperClassName = '' }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-ink-100 ${wrapperClassName}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-ink-200" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`${className} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
