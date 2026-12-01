import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import FitText from './FitText'

export default function CtaBand({ kicker = 'Next cup loading', line = 'Get your team in' }) {
  return (
    <section className="cta">
      <Link to="/contact" className="cta__link wrap" data-cursor="Let's go">
        <div className="cta__meta mono">
          <span>{kicker}</span>
          <span>Register / Enquire <Arrow/></span>
        </div>
        <FitText className="display">{line} <Arrow/></FitText>
      </Link>
    </section>
  )
}
