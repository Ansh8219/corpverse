import { homepageMedia } from '../config/media'
import { instagramPhoto } from '../config/instagramMedia'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import Board from '../components/Board'
import CtaBand from '../components/CtaBand'
import Partners from '../components/Partners'
import { Lines, Reveal } from '../components/Reveal'
import { companies } from '../data/content'

export default function ForCompanies() {
  return (
    <Page title="For Companies">
      <PageHero image={instagramPhoto['badminton-courts']} index="02" kicker="Host · Manage · Compete" title="For companies" intro={companies.intro} />

      <section className="section section--tight wrap">
        <div className="formats">
          {companies.formats.map((f, i) => (
            <Reveal className="format" key={f.title} delay={i * 0.05}>
              <img className="format__image" src={homepageMedia.programs[i].src} alt={homepageMedia.programs[i].alt} loading="lazy" />
              <span className="format__no display">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display">{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section invert">
        <div className="wrap platform">
          <div>
            <p className="mono">The Corpverse platform</p>
            <Lines className="display h-xl" lines={['Powerful tools,', <span className="outline" key="b">built for</span>, <span className="outline" key="c">organisations.</span>]} />
          </div>
          <Reveal className="platform__board"><Board /></Reveal>
        </div>
        <div className="wrap features">
          {companies.features.map((f, i) => (
            <Reveal className="feature" key={f.title} delay={i * 0.05}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight wrap company-process" aria-labelledby="company-process-title">
        <h2 className="display" id="company-process-title">How it works</h2>
        <div className="steps">
          {companies.process.map((s, i) => (
            <Reveal className="step" key={s.title} delay={i * 0.08}>
              <span className="step__no display">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Partners />
      <CtaBand kicker="Your company vs Dubai" line="Book your tournament" />
    </Page>
  )
}
