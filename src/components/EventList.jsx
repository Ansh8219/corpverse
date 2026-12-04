import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import Img from './Img'
import { Reveal } from './Reveal'

export default function EventList({ items }) {
  return (
    <div className="event-grid">
      {items.map(event => (
        <Reveal as="article" className="event-card" key={event.slug} y={24}>
          <Link to={`/tournaments/${event.slug}`} className="event-card__link">
            <div className={event.video ? 'event-card__image event-card__image--video' : 'event-card__image'}>
              <Img src={event.image} alt="" className="cover" label={event.edition} />
            </div>
            <div className="event-card__body">
              <p className="mono">{event.sport} · {event.date}</p>
              <h2>{event.title}</h2>
              <span>{event.location}</span>
              <span className="event-card__cta">{event.video ? 'Watch reel & view details' : 'View tournament'} <Arrow dir="upright" /></span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}
