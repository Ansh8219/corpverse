import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../motion/runtime'
import { reducedMotion } from '../config/motion'

export let lenis = null

export function lenisDiagnostics() {
  return { active: !!lenis, stopped: lenis?.isStopped ?? null, scroll: lenis?.scroll ?? window.scrollY }
}

if (import.meta.env.DEV) window.__lenisDiagnostics = lenisDiagnostics

// Owned by the application shell, including during StrictMode's setup/cleanup cycle.
export function startLenis() {
  const preference = matchMedia(reducedMotion)
  const tick = seconds => lenis?.raf(seconds * 1000)
  function reset() {
    gsap.ticker.remove(tick)
    lenis?.off('scroll', ScrollTrigger.update)
    lenis?.destroy()
    lenis = null
  }
  function configure() {
    reset()
    if (!preference.matches) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, autoRaf: false })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.lagSmoothing(0)
      gsap.ticker.add(tick)
    }
  }
  let active = true
  let frame = 0
  function refresh() {
    if (!active || frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      ScrollTrigger.refresh()
    })
  }
  addEventListener('resize', refresh, { passive: true })
  document.fonts.ready.then(refresh)
  configure()
  preference.addEventListener('change', configure)
  return () => {
    active = false
    preference.removeEventListener('change', configure)
    removeEventListener('resize', refresh)
    cancelAnimationFrame(frame)
    reset()
  }
}

export function scrollToPosition(top = 0) {
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true })
  else window.scrollTo({ top, behavior: 'instant' })
  requestAnimationFrame(() => ScrollTrigger.refresh())
}
