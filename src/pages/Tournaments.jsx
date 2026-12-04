import { instagramPhoto } from '../config/instagramMedia'
import { useState } from 'react'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import EventList from '../components/EventList'
import CtaBand from '../components/CtaBand'
import { Reveal } from '../components/Reveal'
import { events, news } from '../data/content'

const filters = ['All', ...new Set(events.map((e) => e.sport))]

export default function Tournaments() {
  const [f, setF] = useState('All')
  const list = f === 'All' ? events : events.filter((e) => e.sport === f)
  const onFilterKeyDown = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const buttons = [...event.currentTarget.parentElement.querySelectorAll('[role="tab"]')]
    const current = buttons.indexOf(event.currentTarget)
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 :
      (current + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length
    buttons[next].focus()
    buttons[next].click()
  }

  return (
    <Page title="Tournaments">
      <PageHero image={instagramPhoto['team']}
        className="phero--tournaments"
        imageClassName="phero__image--team"
        title="Tournaments"
        intro={['Explore past Corpverse tournaments in Dubai.', 'Find dates, formats and editions by sport.']}
      />
      <section className="section section--tight wrap">
        <div className="filters" role="tablist" aria-label="Filter tournaments by sport">
          {filters.map((x) => (
            <button key={x} role="tab" aria-selected={f === x} aria-controls="tournament-results" tabIndex={f === x ? 0 : -1} className={f === x ? 'is-on' : ''} onClick={() => setF(x)} onKeyDown={onFilterKeyDown}>
              {x}
              <sup>{x === 'All' ? events.length : events.filter((e) => e.sport === x).length}</sup>
            </button>
          ))}
        </div>
        <div id="tournament-results" role="tabpanel" aria-live="polite">
          <EventList items={list} key={f} />
        </div>
        <Reveal className="news">
          <span className="mono">{news.label}</span>
          <strong>{news.title}</strong>
          <span>{news.text}</span>
        </Reveal>
      </section>
      <CtaBand kicker="Next edition loading" />
    </Page>
  )
}
