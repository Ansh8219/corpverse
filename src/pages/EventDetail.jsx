import { Link, useParams } from 'react-router-dom'
import Arrow from '../components/Arrow'
import { motion } from 'motion/react'
import Page from '../components/Page'
import Img from '../components/Img'
import CtaBand from '../components/CtaBand'
import { Reveal } from '../components/Reveal'
import { events } from '../data/content'
import NotFound from './NotFound'

export default function EventDetail() {
  const { slug } = useParams()
  const i = events.findIndex((e) => e.slug === slug)
  if (i === -1) return <NotFound />
  const e = events[i]
  const next = events[(i + 1) % events.length]
  const facts = [['Date', e.date], ['Location', e.location], ['Sport', e.sport], ...e.facts]

  return (
    <Page title={e.title}>
      <header className="event-heading wrap">
        <Link to="/tournaments" className="event-heading__back">← All tournaments</Link>
        <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <p className="mono">{e.sport} · {e.date}</p>
          <h1 className="display">{e.title}</h1>
        </motion.div>
      </header>

      <section className="detail wrap">
        <Reveal className="detail__media">
          {e.video ? (
            <video key={e.video} className="detail__video" src={e.video} poster={e.image} controls playsInline preload="none" aria-label={`${e.title} reel`} />
          ) : (
            <Img src={e.image} alt={e.imageAlt || ''} className={e.image ? 'cover detail__poster' : 'cover'} label={e.edition} />
          )}
          {e.tag && <span className="detail__tag mono">{e.tag}</span>}
        </Reveal>
        <div className="detail__body">
          <Reveal as="p" className="lead lead--xl">{e.summary}</Reveal>
          <dl className="facts">
            {facts.map(([k, v], n) => (
              <Reveal key={k} delay={n * 0.05}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="detail__btns">
            <Link to={`/contact?event=${e.slug}`} className="btn">Enquire about the next edition <Arrow/></Link>
            <a href="https://www.instagram.com/corpverse_uae" target="_blank" rel="noreferrer" className="btn btn--line">Corpverse on Instagram <Arrow dir="upright"/></a>
          </div>
        </div>
      </section>

      <Link to={`/tournaments/${next.slug}`} className="nextev wrap" data-cursor="Next">
        <span className="mono">Next tournament</span>
        <div className="display nextev__title">{next.title} <Arrow/></div>
      </Link>
      <CtaBand />
    </Page>
  )
}
