import { useState } from 'react'

// Image that falls back to a monochrome placeholder if the file is missing.
export default function Img({ src, alt = '', className = '', label }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt}>
        {label && <span className="ph__label" style={{ '--ph-size': `${Math.min(30, 88 / String(label).length)}cqw` }}>{label}</span>}
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
}
