import { sportsImage } from '../config/sportsImagery'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import ScrollText from '../components/ScrollText'
import Celebrity from '../components/Celebrity'
import Partners from '../components/Partners'
import CtaBand from '../components/CtaBand'
import Img from '../components/Img'
import { Lines, Reveal } from '../components/Reveal'
import { about, news } from '../data/content'

const venueIllustration = sportsImage['padel-cup']
const appearanceIllustration = sportsImage['courtside-strategy']

export default function About() {
  return (
    <Page title="About">
      <PageHero image={sportsImage["post-match"]} index="03" kicker="Dubai's corporate sports community" title="About us" />

      <section className="statement wrap">
        <span className="mono statement__k">( The idea )</span>
        <ScrollText text={about.intro} className="display-text" />
      </section>

      <section className="pillars wrap" aria-label="What brings teams together">
        {about.pillars.map((p, i) => (
          <Reveal className="pillar" key={p.title} delay={i * 0.08}>
            <h3 className="display">{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </section>

      <section className="venue">
        <div className="venue__media">
          <Img src={venueIllustration.src} alt={venueIllustration.alt} className="cover" />
          <span className="about-image-note">Illustrative image</span>
        </div>
        <div className="venue__body">
          <p className="mono">Home court</p>
          <Lines className="display h-xl" lines={['Danube', <span className="outline" key="s">Sports World.</span>]} />
          <Reveal><p className="lead">{about.venue.text}</p></Reveal>
        </div>
      </section>

      <Celebrity illustration={appearanceIllustration} />

      <section className="section section--tight wrap">
        <Reveal className="news">
          <span className="mono">{news.label}</span>
          <strong>{news.title}</strong>
          <span>{news.text}</span>
        </Reveal>
      </section>

      <Partners />
      <CtaBand />
    </Page>
  )
}
