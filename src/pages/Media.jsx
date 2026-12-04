import { instagramPhoto, instagramReels } from '../config/instagramMedia'
import { useEffect, useRef, useState } from 'react'
import Arrow from '../components/Arrow'
import { AnimatePresence, motion } from 'motion/react'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import Img from '../components/Img'
import CtaBand from '../components/CtaBand'
import { Lines } from '../components/Reveal'
import { gallery, brand } from '../data/content'
import { lenis } from '../lib/lenis'
import { motion as motionConfig } from '../config/motion'

export default function Media() {
  const [active, setActive] = useState(null)
  const closeButton = useRef(null)
  const restoreFocus = useRef(null)

  useEffect(() => {
    if (active === null) return
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setActive(null)
      } else if (event.key === 'Tab') {
        event.preventDefault()
        closeButton.current?.focus()
      }
    }
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    const frame = requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }))
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      lenis?.start()
      restoreFocus.current?.focus({ preventScroll: true })
    }
  }, [active])

  const openPreview = (index, event) => {
    restoreFocus.current = event.currentTarget
    setActive(index)
  }
  return (
    <Page title="Media">
      <PageHero image={instagramPhoto['event-court']} index="04" kicker="Match day, on record" title="Media">
        <a href={brand.instagram} target="_blank" rel="noreferrer" className="btn btn--line">{brand.instagramHandle} <Arrow dir="upright"/></a>
      </PageHero>

      <section className="section section--tight wrap">
        <Lines className="display h-l" lines={['Corpverse reels']} />
        <ul className="media-reels">
          {instagramReels.map(reel => (
            <li key={reel.src}>
              <video src={reel.src} poster={reel.poster} controls playsInline preload="none" aria-label={reel.title} />
              <p>{reel.title}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--tight wrap">
        <Lines className="display h-l" lines={['Sports gallery']} />
        <div className="gal">
          {gallery.map((g, i) => (
            <button key={g.src} className="gal__item" onClick={(event) => openPreview(i, event)} data-cursor="Open" aria-label={`Open image: ${g.alt}`}>
              <Img src={g.src} alt={g.alt} className="cover" />
            </button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: motionConfig.overlay.enter } }}
            exit={{ opacity: 0, transition: { duration: motionConfig.overlay.exit } }}
            onClick={(event) => { if (event.target === event.currentTarget) setActive(null) }}
          >
            <button ref={closeButton} className="lightbox__close mono" aria-label="Close image preview" onClick={() => setActive(null)}>Close ✕</button>
            <motion.div
              className="lightbox__frame"
              initial={{ y: 24, scale: 0.985 }}
              animate={{ y: 0, scale: 1, transition: { duration: motionConfig.overlay.enter, ease: motionConfig.easeOut } }}
              exit={{ y: 12, scale: 0.99, transition: { duration: motionConfig.overlay.exit } }}
            >
              <Img src={gallery[active].src} alt={gallery[active].alt} className="lightbox__img" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <CtaBand kicker="Be in the next reel" />
    </Page>
  )
}
