import { useState } from 'react'
import { celebrity } from '../data/content'
import Img from './Img'
import { Lines, Reveal } from './Reveal'

export default function Celebrity({ illustration }) {
  const [videoOk, setVideoOk] = useState(true)
  return (
    <section className="celeb">
      <div className="celeb__media">
        {illustration ? (
          <>
            <Img src={illustration.src} alt={illustration.alt} className="cover" />
            <span className="about-image-note">Illustrative image</span>
          </>
        ) : videoOk ? (
          <video src={celebrity.video} poster={celebrity.image} autoPlay muted loop playsInline onError={() => setVideoOk(false)} />
        ) : (
          <Img src={celebrity.image} alt={`${celebrity.first} ${celebrity.last}`} className="cover" label="Roadies" />
        )}
      </div>
      <div className="celeb__body">
        <p className="mono">{celebrity.kicker}</p>
        <Lines className="display celeb__name" lines={[celebrity.first, <span className="outline" key="l">{celebrity.last}</span>]} />
        <Reveal>
          <p className="lead">{celebrity.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
