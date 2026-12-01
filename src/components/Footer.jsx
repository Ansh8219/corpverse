import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import { brand, nav } from '../data/content'
import FitText from './FitText'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top wrap">
        <div className="footer__col footer__col--wide">
          <p className="mono">Ready to compete?</p>
          <Link to="/contact" className="footer__big-link" data-cursor="Enquire">
            Enter your team <span><Arrow dir="upright"/></span>
          </Link>
        </div>
        <div className="footer__col">
          <p className="mono">Pages</p>
          {nav.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </div>
        <div className="footer__col">
          <p className="mono">Connect</p>
          <a href={brand.instagram} target="_blank" rel="noreferrer">Instagram <Arrow dir="upright"/></a>
          <Link to="/contact">Team enquiries <Arrow/></Link>
          {brand.contactVerified && <a href={`mailto:${brand.email}`}>{brand.email}</a>}
        </div>
        <div className="footer__col">
          <p className="mono">Home court</p>
          <span>{brand.venue}</span>
          <span>{brand.location}</span>
        </div>
      </div>
      <div className="footer__word wrap">
        <FitText className="display">Corpverse</FitText>
      </div>
      <div className="footer__bottom wrap mono">
        <span>© {YEAR} {brand.name}</span>
        <span>{brand.tagline}</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
      </div>
    </footer>
  )
}
