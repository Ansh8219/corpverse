import { useEffect, useLayoutEffect } from 'react'
import { motion } from 'motion/react'
import { scrollToPosition } from '../lib/lenis'
import { motion as motionConfig } from '../config/motion'

// Wraps every route: curtain wipes in on exit and out on enter.
export default function Page({ children, title }) {
  const legacyCapture = import.meta.env.DEV && new URLSearchParams(window.location.search).has('legacy')
  useLayoutEffect(() => {
    scrollToPosition(0)
    const frame = requestAnimationFrame(() => scrollToPosition(0))
    return () => cancelAnimationFrame(frame)
  }, [])
  useEffect(() => {
    document.title = title ? `${title} — Corpverse UAE` : 'Corpverse UAE — Corporate Sports & Tournaments, Dubai'
  }, [title])
  return (
    <>
      <motion.div
        className="curtain curtain--paper"
        style={{ originY: 0 }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: motionConfig.route.enter, ease: motionConfig.easeInOut, delay: motionConfig.route.delay } }}
        exit={{ scaleY: 0 }}
      />
      <motion.div
        className="curtain curtain--ink"
        style={{ originY: 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: motionConfig.route.exit, ease: motionConfig.easeInOut } }}
      />
      <motion.main className={title && !legacyCapture ? 'internal-page' : undefined}>
        {children}
      </motion.main>
    </>
  )
}
