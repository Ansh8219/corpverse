import { Link, useParams } from 'react-router-dom'
import Arrow from '../components/Arrow'
import { motion } from 'motion/react'
import Page from '../components/Page'
import FitText from '../components/FitText'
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
  const facts = [['Date', e.date], ['Venue', e.venue], ['Sport', e.sport], ...e.facts]

  return (
    <Page title={e.title}>
      <section className="phero wrap">
        <div className="phero__meta mono">
          <Link to="/tournaments">← All tournaments</Link>
          <span>{e.sport}</span>
          <span>Edition {e.edition}</span>
        </div>
        <motion.div
          className="phero__title"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
        >
          <FitText as="h1" className="display">{e.title}</FitText>
        </motion.div>
      </section>

      <section className="detail wrap">
        <Reveal className="detail__media">
          <Img src={e.image} alt={e.title} className="cover" label={e.edition} />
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
            <Link to={`/contact?event=${e.slug}`} className="btn">Register for the next edition <Arrow/></Link>
            <a href="https://www.instagram.com/corpverse_uae" target="_blank" rel="noreferrer" className="btn btn--line">Photos on Instagram <Arrow dir="upright"/></a>
          </div>
        </div>
      </section>

      <Link to={`/tournaments/${next.slug}`} className="nextev wrap" data-cursor="Next">
        <span className="mono">Next tournament</span>
        <FitText className="display outline-hover">{next.title} <Arrow/></FitText>
      </Link>
      <CtaBand />
    </Page>
  )
}
