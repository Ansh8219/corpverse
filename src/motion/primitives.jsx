import { useRef } from 'react'
import { gsap, ScrollTrigger, useScene } from './runtime'

export function MaskedText({ children, as: Tag = 'h2', className = '', id }) {
  const root = useRef(null)
  useScene(root, element => {
    const lines = element.querySelectorAll('[data-mask-line]')
    gsap.set(lines, { yPercent: 108 })
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(lines, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: .1 }),
    })
    return () => trigger.kill()
  })
  return <Tag ref={root} className={className} id={id}>{children.map((line, index) => (
    <span className="motion-mask" key={index}><span data-mask-line>{line}</span></span>
  ))}</Tag>
}

export function ImageReveal({ children, className = '' }) {
  const root = useRef(null)
  useScene(root, element => {
    const strips = Array.from({ length: 7 }, () => ({ size: 0 }))
    function render() {
      const points = []
      strips.forEach(({ size }, index) => {
        const center = (index + .5) / strips.length * 100
        const half = size * (50 / strips.length + .25)
        points.push(`-1% ${center-half}%`, `101% ${center-half}%`, `101% ${center+half}%`, `-1% ${center+half}%`)
      })
      element.style.clipPath = `polygon(${points.join(',')})`
    }
    render()
    const tween = gsap.to(strips, {
      size: 1, duration: 1, ease: 'power3.inOut', stagger: .06, paused: true,
      onUpdate: render, onComplete: () => { element.style.clipPath = '' },
    })
    const trigger = ScrollTrigger.create({ trigger: element, start: 'top 82%', once: true, onEnter: () => tween.play() })
    return () => { trigger.kill(); tween.kill() }
  })
  return <div ref={root} className={className}>{children}</div>
}

export function ScrollWords({ children, className = '' }) {
  const root = useRef(null)
  const words = String(children).split(' ')
  useScene(root, element => {
    gsap.fromTo(element.children, { opacity: .48 }, {
      opacity: 1, stagger: .15, ease: 'none',
      scrollTrigger: { trigger: element, start: 'top 85%', end: 'bottom 55%', scrub: true },
    })
  })
  return <p ref={root} className={className}>{words.map((word, index) => <span key={index}>{word} </span>)}</p>
}

export function MotionMarquee({ items }) {
  const root = useRef(null)
  useScene(root, element => {
    const track = element.firstElementChild
    const loop = gsap.fromTo(track, { xPercent: 0 }, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 })
    const skew = gsap.quickTo(track, 'skewX', { duration: .4, ease: 'power3' })
    let scale = 1
    function update(self) {
      const velocity = self.getVelocity()
      scale = 1 + Math.min(Math.abs(velocity) / 300, 5)
      loop.timeScale(scale)
      skew(gsap.utils.clamp(-8, 8, -velocity / 260))
      gsap.to(loop, { timeScale: 1, duration: 1.2, ease: 'power2.out', overwrite: true })
    }
    const trigger = ScrollTrigger.create({
      trigger: element, start: 'top bottom', end: 'bottom top', onUpdate: update,
      onToggle: self => self.isActive ? loop.resume() : loop.pause(),
    })
    const slow = () => gsap.to(loop, { timeScale: .18, duration: .5, ease: 'power2.inOut' })
    const resume = () => gsap.to(loop, { timeScale: scale, duration: .5, ease: 'power2.inOut' })
    element.addEventListener('pointerenter', slow)
    element.addEventListener('pointerleave', resume)
    return () => {
      element.removeEventListener('pointerenter', slow)
      element.removeEventListener('pointerleave', resume)
      trigger.kill(); loop.kill()
    }
  })
  const row = [...items, ...items]
  return <div ref={root} className="motion-marquee"><div>{row.map((item, index) => <span key={index}>{item}</span>)}</div></div>
}
