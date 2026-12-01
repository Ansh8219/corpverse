import { useEffect, useRef, useState } from 'react'
import Arrow from './Arrow'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { nav, brand } from '../data/content'
import { lenis } from '../lib/lenis'
import { motion as motionConfig } from '../config/motion'

export default function Nav() {
  const location = useLocation()
  const [openPath, setOpenPath] = useState(null)
  const open = openPath === location.pathname
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const trigger = useRef(null)
  const panel = useRef(null)
  const restoreTrigger = useRef(true)

  useEffect(() => {
    let last = 0
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const y = window.scrollY
        setSolid(y > 30)
        setHidden(y > 300 && y > last + 2)
        last = y
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    const triggerElement = trigger.current
    const background = [...document.querySelectorAll('main, footer')]
    const close = (returnFocus = true) => {
      restoreTrigger.current = returnFocus
      setOpenPath(null)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close(true)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = [trigger.current, ...panel.current.querySelectorAll('a[href], button:not([disabled])')].filter(Boolean)
      const first = focusable[0]
      const last = focusable.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    background.forEach((element) => { element.inert = true })
    document.addEventListener('keydown', onKeyDown)
    const focusFrame = requestAnimationFrame(() => panel.current?.querySelector('a[href]')?.focus())
    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', onKeyDown)
      background.forEach((element) => { element.inert = false })
      document.body.style.overflow = previousOverflow
      lenis?.start()
      if (restoreTrigger.current) triggerElement?.focus({ preventScroll: true })
      restoreTrigger.current = true
    }
  }, [open])

  const closeForNavigation = () => {
    restoreTrigger.current = false
    setOpenPath(null)
  }

  return (
    <>
      <header className={`nav ${solid ? 'nav--solid' : ''} ${hidden && !open ? 'nav--hidden' : ''}`}>
        <Link to="/" className="nav__logo">
          CORPVERSE<em>UAE</em>
        </Link>
        <nav className="nav__links" aria-label="Main">
          {nav.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav__right">
          <Link to="/contact" className="btn btn--sm nav__cta">Register a team</Link>
          <button ref={trigger} className="nav__menu" onClick={() => { restoreTrigger.current = true; setOpenPath((path) => path === location.pathname ? null : location.pathname) }} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            <span>{open ? 'Close' : 'Menu'}</span>
            <i className={open ? 'x' : ''} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="site-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: motionConfig.menu.enter, ease: motionConfig.easeInOut } }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: motionConfig.menu.exit, ease: motionConfig.easeInOut } }}
          >
            <nav className="menu__links">
              {[{ to: '/', label: 'Home' }, ...nav].map((l, i) => (
                <div className="line" key={l.to}>
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: 0, transition: { duration: motionConfig.menu.line, ease: motionConfig.easeOut, delay: 0.2 + i * motionConfig.menu.stagger } }}
                  >
                    <NavLink to={l.to} end className={({ isActive }) => (isActive ? 'is-active' : '')} onClick={closeForNavigation}>
                      <span className="mono">0{i + 1}</span>
                      {l.label}
                    </NavLink>
                  </motion.div>
                </div>
              ))}
            </nav>
            <div className="menu__foot mono">
              <a href={brand.instagram} target="_blank" rel="noreferrer">Instagram <Arrow dir="upright"/></a>
              <span>{brand.venue}, {brand.city}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
