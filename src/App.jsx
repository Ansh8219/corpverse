import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import WhatsApp from './components/WhatsApp'
import Home from './pages/Home'
import { ReadyContext } from './lib/ready'
import { startLenis, scrollToPosition } from './lib/lenis'

const MotionLab = import.meta.env.DEV ? lazy(() => import('./dev/MotionLab')) : null
const Tournaments = lazy(() => import('./pages/Tournaments'))
const EventDetail = lazy(() => import('./pages/EventDetail'))
const ForCompanies = lazy(() => import('./pages/ForCompanies'))
const About = lazy(() => import('./pages/About'))
const Media = lazy(() => import('./pages/Media'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const scrollPositions = useRef(new Map())
  const previousLocation = useRef(location.key)
  const [loading, setLoading] = useState(() => {
    const capture = import.meta.env.DEV && new URLSearchParams(location.search).get('capture') === '1'
    return location.pathname === '/' && !capture && !matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => {
    const stop = startLenis()
    history.scrollRestoration = 'manual'
    return stop
  }, [])

  useEffect(() => {
    if (previousLocation.current !== location.key) {
      scrollPositions.current.set(previousLocation.current, window.scrollY)
      previousLocation.current = location.key
    }
  }, [location.key])

  const restoreRouteScroll = useCallback(() => {
    const top = navigationType === 'POP' ? scrollPositions.current.get(location.key) || 0 : 0
    scrollToPosition(top)
  }, [location.key, navigationType])

  const lab = import.meta.env.DEV && location.pathname === '/dev/motion-lab'

  if (lab) {
    return <Suspense fallback={null}><Routes><Route path="/dev/motion-lab" element={<MotionLab />} /></Routes></Suspense>
  }

  return (
    <ReadyContext.Provider value={!loading}>
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={restoreRouteScroll}>
        <Suspense fallback={<div className="route-loading" role="status" aria-live="polite"><span className="mono">Loading route</span></div>}><Routes location={location} key={location.key}>
          <Route path="/" element={<Home />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/tournaments/:slug" element={<EventDetail />} />
          <Route path="/for-companies" element={<ForCompanies />} />
          <Route path="/about" element={<About />} />
          <Route path="/media" element={<Media />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes></Suspense>
      </AnimatePresence>
      <Footer />
      <WhatsApp />
      <div className="grain" aria-hidden="true" />
    </ReadyContext.Provider>
  )
}
