import { useEffect, useRef } from 'react'
import { createWarmRenderer } from './renderer'
import './warm-reveal.css'

let shared = null
let users = 0

export default function WarmReveal({ src, alt, focalPoint = [.5, .5], className = '', onStatus }) {
  const image = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onStatus?.({ fallback: true, reason: 'reduced-motion' })
      return
    }
    shared ||= createWarmRenderer()
    if (!shared) {
      onStatus?.({ fallback: true, reason: 'webgl2' })
      return
    }
    users++
    if (import.meta.env.DEV) window.__warmReveal = shared
    const remove = shared.add(canvas.current, image.current, focalPoint)
    onStatus?.({ fallback: false, ...shared.diagnostics })
    return () => {
      remove()
      users--
      if (!users) shared = null
    }
  }, [focalPoint, onStatus])

  return (
    <figure className={`warm-reveal ${className}`}>
      <img ref={image} src={src} alt={alt} />
      <canvas ref={canvas} aria-hidden="true" />
    </figure>
  )
}
