import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { motion as motionConfig } from '../config/motion'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    let raf
    const start = performance.now()
    const dur = 1500
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1)
      setN(Math.round(100 * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: motionConfig.reveal.duration, ease: motionConfig.easeInOut } }}
    >
      <div className="preloader__top mono">
        <span>Corpverse UAE</span>
        <span>Dubai · 25.20°N 55.27°E</span>
      </div>
      <div className="preloader__count">{String(n).padStart(3, '0')}</div>
      <div className="preloader__bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
    </motion.div>
  )
}
