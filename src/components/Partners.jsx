import { partners } from '../data/content'
import Marquee from './Marquee'

export default function Partners() {
  return (
    <section className="partners">
      <div className="wrap partners__head mono">
        <span>Partners & supporters</span>
        <span>{String(partners.length).padStart(2, '0')}</span>
      </div>
      <Marquee items={partners} sep="/" className="marquee--partners" speed={35} />
    </section>
  )
}
