import { useLayoutEffect, useRef, useState } from 'react'
import Arrow from './Arrow'
import { motion, useScroll, useTransform } from 'motion/react'
import { sports } from '../data/content'
import { useMedia } from '../lib/useMedia'
import Img from './Img'

// Pinned section: vertical scroll drives a horizontal track of sport panels.
export default function SportsScroller() {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const [dist, setDist] = useState(0)
  const desktop = useMedia('(min-width: 900px)')
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  useLayoutEffect(() => {
    const measure = () => setDist(Math.max(0, trackRef.current.scrollWidth - window.innerWidth))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section
      className="hscroll"
      ref={wrapRef}
      style={desktop ? { height: `calc(100vh + ${dist}px)` } : undefined}
    >
      <div className="hscroll__sticky">
        <div className="hscroll__head wrap">
          <span className="mono">Disciplines — 07</span>
          <span className="mono">Scroll <Arrow/></span>
        </div>
        <motion.div className="hscroll__track" ref={trackRef} style={desktop ? { x } : undefined}>
          <div className="spanel spanel--intro">
            <h2 className="display">Seven<br />sports.<br /><span className="outline">One<br />arena.</span></h2>
          </div>
          {sports.map((s, i) => (
            <article className="spanel" key={s.slug} id={`sport-${s.slug}`}>
              <span className="spanel__no display">{String(i + 1).padStart(2, '0')}</span>
              <div className="spanel__media">
                <Img src={s.image} alt={s.name} className="cover" label={s.name} />
              </div>
              <div className="spanel__body">
                <h3 className="display">{s.name}</h3>
                <p>{s.note}</p>
                <ul>{s.tags.map((t) => <li className="mono" key={t}>{t}</li>)}</ul>
              </div>
            </article>
          ))}
        </motion.div>
        {desktop && (
          <div className="hscroll__bar wrap"><motion.span style={{ scaleX: bar }} /></div>
        )}
      </div>
    </section>
  )
}
