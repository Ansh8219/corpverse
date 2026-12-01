import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'
import { breakpoints } from '../config/motion'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export function motionDiagnostics() {
  return { scrollTriggers: ScrollTrigger.getAll().length, tickerTime: gsap.ticker.time }
}

if (import.meta.env.DEV) window.__motionDiagnostics = motionDiagnostics

export function useScene(root, setup) {
  const setupRef = useRef(setup)
  useLayoutEffect(() => {
    setupRef.current = setup
  }, [setup])
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: `(min-width: ${breakpoints.desktop}px)`,
    }, context => {
      if (context.conditions.motion) return setupRef.current(root.current, context.conditions)
    }, root)
    return () => media.revert()
  }, [root])
}
