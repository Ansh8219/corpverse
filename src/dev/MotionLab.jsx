import { useCallback, useRef, useState } from 'react'
import WarmReveal from '../motion/warm/WarmReveal'
import { ImageReveal, MaskedText, MotionMarquee, ScrollWords } from '../motion/primitives'
import { gsap, useScene } from '../motion/runtime'
import { labMedia } from './media'
import './motion-lab.css'

const words = ['Padel', 'Cricket', 'Football', 'Pickleball']

function FilmStudy() {
  const root = useRef(null)
  useScene(root, element => {
    const video = element.querySelector('video')
    gsap.fromTo(video, { scale: 1.05, yPercent: 0 }, {
      scale: 1.2, yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: true },
    })
  })
  return <section className="lab-film" ref={root}>
    <video autoPlay muted loop playsInline poster={labMedia.film.poster} aria-label={labMedia.film.alt}>
      <source src={labMedia.film.src} type={labMedia.film.type} />
    </video>
    <div className="lab-film__copy">
      <MaskedText as="h1" className="lab-display">{['Core motion.', 'Original media.']}</MaskedText>
      <p>Development-only engine study</p>
    </div>
  </section>
}

function StickyStudy() {
  return <section className="lab-sticky">
    <aside><div><p>Sticky storytelling</p><h2>Follow the match.</h2></div></aside>
    <div className="lab-sticky__steps">
      {['Prepare the court', 'Read the point', 'Meet the moment'].map((title, index) => <article key={title}>
        <span>0{index + 1}</span><h3>{title}</h3><p>The document scroll drives native sticky composition and measured entrances.</p>
      </article>)}
    </div>
  </section>
}

export default function MotionLab() {
  const [status, setStatus] = useState({})
  const onStatus = useCallback(next => setStatus(next), [])
  return <main className="motion-lab">
    <FilmStudy />
    <MotionMarquee items={words} />
    <section className="lab-intro">
      <ScrollWords>One scroll clock coordinates measured typography, sticky layout and a low resolution color field.</ScrollWords>
    </section>
    <section className="lab-warm">
      <div className="lab-warm__copy"><p>WarmReveal / WebGL2</p><h2>Move across the print.</h2><p>On touch, scroll its center through the viewport. The ordinary image remains the fallback.</p><output aria-live="polite">{status.fallback ? `Fallback: ${status.reason}` : `${status.floatingPoint ? 'Float' : 'Byte'} field · ${status.hoverless ? 'center focus' : 'pointer trail'}`}</output></div>
      <ImageReveal className="lab-warm__media"><WarmReveal {...labMedia.print} onStatus={onStatus} /></ImageReveal>
    </section>
    <StickyStudy />
    <section className="lab-end"><MaskedText className="lab-display">{['Built for content.', 'Tuned for motion.']}</MaskedText></section>
  </main>
}
