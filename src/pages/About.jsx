import { instagramPhoto } from '../config/instagramMedia'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import ScrollText from '../components/ScrollText'
import Celebrity from '../components/Celebrity'
import Partners from '../components/Partners'
import CtaBand from '../components/CtaBand'
import Img from '../components/Img'
import { Lines, Reveal } from '../components/Reveal'
import { about, news } from '../data/content'

const eventPhoto = instagramPhoto['badminton-courts']
const appearancePhoto = instagramPhoto['interview']

export default function About() {
  return (
    <Page title="About">
      <PageHero image={instagramPhoto['group-photo']} index="03" kicker="Sports event agency · Dubai" title="About us" />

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
          <Img src={eventPhoto.src} alt={eventPhoto.alt} className="cover" />
        </div>
        <div className="venue__body">
          <p className="mono">What we do</p>
          <Lines className="display h-xl" lines={['We run', 'sports events.']} />
          <Reveal><p className="lead">{about.events.text}</p></Reveal>
        </div>
      </section>

      <Celebrity photo={appearancePhoto} />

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
