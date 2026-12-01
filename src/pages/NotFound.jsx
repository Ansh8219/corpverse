import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import Page from '../components/Page'
import PageHero from '../components/PageHero'

export default function NotFound() {
  return (
    <Page title="Not found">
      <PageHero index="404" kicker="Out of bounds" title="Out of court">
        <Link to="/" className="btn">Back to home <Arrow/></Link>
      </PageHero>
    </Page>
  )
}
