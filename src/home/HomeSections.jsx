import { useEffect, useRef, useState } from 'react'
import Arrow from '../components/Arrow'
import { Link, useNavigate } from 'react-router-dom'
import { homeContent as c } from '../config/home'
import { gsap, ScrollTrigger, useScene } from '../motion/runtime'
import { ImageReveal, MaskedText, MotionMarquee, ScrollWords } from '../motion/primitives'
import { useMedia } from '../lib/useMedia'
import { useReady } from '../lib/ready'

const Media=({className='',media,alt})=><div className={`cvh-media ${className}`}><img src={media.src} width={media.width} height={media.height} loading="lazy" decoding="async" alt={alt||media.alt}/></div>

export function HeroSection() {
  const root = useRef(null)
  const ready = useReady()
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
  useEffect(() => {
    if (!ready || reducedMotion) return
    const context = gsap.context(() => {
      gsap.timeline()
        .fromTo('.cvh-hero__film', { clipPath: 'inset(32% 42%)' }, { clipPath: 'inset(0% 0%)', duration: 1.25, ease: 'expo.inOut' })
        .fromTo('[data-hero-line]', { yPercent: 110 }, { yPercent: 0, duration: 1.05, stagger: .1, ease: 'expo.out' }, '-=.48')
        .fromTo('.cvh-hero__enter', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .7, stagger: .08 }, '-=.62')
      if (matchMedia('(min-width: 601px)').matches) gsap.to('.cvh-hero__film video', {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 },
      })
      gsap.to('.cvh-hero__lockup', {
        opacity: .1, yPercent: 30, ease: 'none',
        scrollTrigger: { trigger: root.current, start: '35% top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => context.revert()
  }, [ready, reducedMotion])

  return (
    <section className="cvh-hero" ref={root} aria-labelledby="home-title">
      <div className="cvh-hero__film">
        {!reducedMotion ? (
          <video src={c.media.heroVideo} poster={c.media.heroPhoto.src} autoPlay muted loop playsInline aria-hidden="true" />
        ) : (
          <img src={c.media.heroPhoto.src} width={c.media.heroPhoto.width} height={c.media.heroPhoto.height} alt="" fetchPriority="high" />
        )}
      </div>
      <div className="cvh-hero__wash" />
      <div className="cvh-hero__copy">
        <span className="cvh-kicker cvh-hero__enter">{c.hero.eyebrow}</span>
        <h1 id="home-title">
          {c.hero.title.map(line => <span className="motion-mask" key={line}><span data-hero-line>{line}{' '}</span></span>)}
        </h1>
        <p className="cvh-hero__enter">{c.hero.deck}</p>
        <Link className="cvh-link cvh-hero__enter" to={c.hero.cta.to}>{c.hero.cta.label} <span><Arrow dir="upright" /></span></Link>
      </div>
      <div className="cvh-hero__lockup" aria-hidden="true"><span>CORP</span><span>VERSE</span></div>
    </section>
  )
}

export function CredibilitySection(){const root=useRef(null);useScene(root,(el,{desktop})=>{if(!desktop)return;gsap.from(el.querySelectorAll('.cvh-proof'),{y:34,opacity:0,stagger:.1,duration:.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 66%'}});gsap.fromTo(el.querySelector('.cvh-number'),{textContent:0},{textContent:c.credibility.figure,duration:1.4,snap:{textContent:1},ease:'power2.out',scrollTrigger:{trigger:el,start:'top 60%',once:true}})});return <section className="cvh-cred cvh-pad" ref={root} aria-labelledby="cred-title"><div className="cvh-grid"><span className="cvh-kicker">01 / In numbers</span><div className="cvh-cred__statement"><div><span className="cvh-number">24</span><h2 id="cred-title">{c.credibility.heading}</h2></div><ScrollWords>{c.credibility.text}</ScrollWords><Link className="cvh-link cvh-link--dark" to={c.credibility.cta.to}>{c.credibility.cta.label} <Arrow dir="upright"/></Link></div></div><div className="cvh-proofs">{c.credibility.proofs.map(([k,v])=><div className="cvh-proof" key={k}><span>{k}</span><strong>{v}</strong></div>)}</div><MotionMarquee items={c.credibility.marquee}/></section>}

export function ProgramsSection(){const[active,setActive]=useState(0),root=useRef(null);useScene(root,el=>{const kills=[...el.querySelectorAll('.cvh-program')].map((row,i)=>ScrollTrigger.create({trigger:row,start:'top 58%',end:'bottom 58%',onEnter:()=>setActive(i),onEnterBack:()=>setActive(i)}));return()=>kills.forEach(x=>x.kill())});return <section className="cvh-programs cvh-pad" ref={root} aria-labelledby="program-title"><div className="cvh-section-head"><span className="cvh-kicker">02 / Formats</span><MaskedText as="h2" className="cvh-title">{['Bring your team','into play.']}</MaskedText><p>Explore a corporate cup, private league, sports day or partnership enquiry.</p></div><div className="cvh-programs__body"><div className="cvh-programs__list">{c.programs.map((x,i)=><Link to={x.to} key={x.title} className={`cvh-program ${active===i?'is-active':''}`} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)}><span>0{i+1}</span><div><h3>{x.title}</h3><p>{x.detail}</p></div><b><Arrow dir="upright"/></b><ImageReveal className="cvh-program__inline"><Media media={c.media.programs[i]}/></ImageReveal></Link>)}</div><div className="cvh-programs__stage"><ImageReveal key={active} className="cvh-programs__picture"><Media media={c.media.programs[active]}/></ImageReveal><span>{c.programs[active].title}</span></div></div></section>}

export function EnquiryFinder(){const navigate=useNavigate(),root=useRef(null),[step,setStep]=useState(0),[intent,setIntent]=useState(''),[changing,setChanging]=useState(false);const choices=step?['Cricket','Pickleball','Padel','Other sport']:['Enter a team','Host an event','Partner with Corpverse'];const swap=next=>{setChanging(true);setTimeout(()=>{setStep(next);setChanging(false);requestAnimationFrame(()=>root.current?.querySelector('.cvh-choices button')?.focus())},430)};const choose=value=>{if(!step&&value!=='Partner with Corpverse'){setIntent(value);swap(1)}else navigate(`/contact?intent=${encodeURIComponent(intent||value)}${step?`&sport=${encodeURIComponent(value)}`:''}`)};return <section ref={root} className={`cvh-finder cvh-pad ${changing?'is-changing':''}`} aria-labelledby="finder-title"><div className="cvh-finder__top"><span className="cvh-kicker">03 / Find your route</span><span>0{step+1} / 02</span></div><div className="cvh-finder__bar"><i style={{width:`${(step+1)*50}%`}}/></div>{step>0&&<button className="cvh-back" onClick={()=>swap(0)}>← Back</button>}<div className="cvh-finder__question"><MaskedText as="h2" className="cvh-title" key={step}>{step?['Which sport','comes first?']:['What brings your','team here?']}</MaskedText><p>Choose what you want to do. We’ll take you to the right enquiry.</p><div className="cvh-choices">{choices.map((x,i)=><button key={x} onClick={()=>choose(x)} disabled={changing}><span>0{i+1}</span><strong>{x}</strong><b><Arrow dir="upright"/></b></button>)}</div><div className="cvh-cover" aria-hidden="true">{[0,1,2,3,4,5].map(i=><i key={i}/>)}</div></div></section>}

export function ProcessSection() {
  const root = useRef(null)
  useScene(root, (section, { desktop }) => {
    section.querySelectorAll('.cvh-process__row').forEach(row => {
      const visual = row.querySelector('.cvh-process__visual')
      const copy = row.querySelector('.cvh-process__copy')
      const track = row.querySelector('.cvh-process__track')

      gsap.timeline({
        defaults: { duration: 1.05, ease: 'power3.out' },
        scrollTrigger: {
          trigger: visual,
          start: 'top 83%',
          toggleActions: 'play none none reset',
        },
      })
        .fromTo(visual, { clipPath: 'inset(0% 0% 80% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
        .fromTo(visual.querySelector('img'), { scale: 1.22, yPercent: 7 }, { scale: 1, yPercent: 0 }, 0)
        .fromTo(copy, { y: desktop ? 38 : 18, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.7 }, 0)
        .fromTo(track, { scaleX: 0 }, { scaleX: 1, duration: 0.9 }, 0)

    })
  })

  return (
    <section ref={root} className="cvh-process cvh-pad" aria-labelledby="process-title">
      <div className="cvh-section-head">
        <span className="cvh-kicker">How it works</span>
        <MaskedText as="h2" id="process-title" className="cvh-title">{['From team sheet', 'to match point.']}</MaskedText>
        <p>Start with your sport and team size. Ask about the format, registration and match day.</p>
      </div>
      <div className="cvh-process__rows">
        {c.process.map(([title, text], index) => (
          <article className="cvh-process__row" key={title}>
            <i className="cvh-process__track" aria-hidden="true" />
            <span aria-hidden="true">0{index + 1}</span>
            <div className="cvh-process__copy">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <Media className="cvh-process__visual" media={c.media.process[index]} />
          </article>
        ))}
      </div>
      <Link to="/contact" className="cvh-link cvh-link--dark">Plan a company event <Arrow dir="upright" /></Link>
    </section>
  )
}

export function AboutSection(){const media=c.media.about;return <section className="cvh-about cvh-pad" aria-labelledby="about-title"><div className="cvh-about__statement"><span className="cvh-kicker">05 / Community</span><ScrollWords>Corpverse plans and runs sports events in Dubai, from single-sport tournaments to company-wide sports days.</ScrollWords></div><div className="cvh-about__body"><Media media={media}/><div><MaskedText as="h2" className="cvh-title">{['Good games.','Better company.']}</MaskedText><p id="about-title">We handle the event format, registration, fixtures, and match-day coordination so your teams can focus on playing.</p><Link to="/about" className="cvh-link cvh-link--dark">About Corpverse <Arrow dir="upright"/></Link></div></div></section>}

export function ParticipationSection(){return <section className="cvh-participation cvh-pad" aria-labelledby="participation-title"><div className="cvh-section-head"><span className="cvh-kicker">07 / Participate</span><MaskedText as="h2" className="cvh-title">{['Choose how to','take part.']}</MaskedText><p>Browse a past cup format, ask about a company event, or discuss a partnership.</p></div><div className="cvh-offers">{c.participation.map((x,i)=><article key={x.title}><Media media={c.media.participation[i]}/><span>{x.no} / {x.meta}</span><h3>{x.title}</h3><p>{x.text}</p><Link to={x.to}>{x.cta} <Arrow dir="upright"/></Link></article>)}</div><details className="cvh-ticket"><summary>Historical cup detail <span>Expand +</span></summary><div><span>Padel Cup 5.0</span><strong>AED 255 / player</strong><span>Minimum three matches</span><em>Historical announcement — not a live offer</em></div></details></section>}

export function JournalSection() {
  const grid = useRef(null)
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reducedMotion || paused) return

    const videos = grid.current.querySelectorAll('video')
    const observer = new IntersectionObserver(entries => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio >= 0.4) {
          target.play().catch(() => {})
        } else {
          target.pause()
        }
      }
    }, { threshold: 0.4 })

    videos.forEach(video => observer.observe(video))
    return () => {
      observer.disconnect()
      videos.forEach(video => video.pause())
    }
  }, [paused, reducedMotion])

  return (
    <section className="cvh-journal cvh-pad" aria-labelledby="journal-title">
      <div className="cvh-journal__intro">
        <h2 className="cvh-title" id="journal-title">Life on<br />court.</h2>
        <div className="cvh-journal__actions">
          <Link className="cvh-link" to="/media">See all reels and photos <Arrow dir="upright" /></Link>
          {!reducedMotion && (
            <button type="button" onClick={() => setPaused(value => !value)}>
              {paused ? 'Resume previews' : 'Pause previews'}
            </button>
          )}
        </div>
      </div>
      <div className="cvh-journal__grid" ref={grid}>
        {c.media.showcaseReels.map(reel => (
          <figure className="cvh-journal__reel" key={reel.src}>
            <video src={reducedMotion ? undefined : reel.src} poster={reel.poster} muted loop playsInline preload="none" aria-hidden="true" />
            <figcaption>{reel.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function ContactSection(){return <section className="cvh-contact cvh-pad" aria-labelledby="contact-title"><div><span className="cvh-kicker">09 / Start a conversation</span><MaskedText as="h2" className="cvh-title">{['Tell us about','your team.']}</MaskedText><p>Choose your sport, tell us how many people are playing and send Corpverse an enquiry.</p></div><div className="cvh-contact__actions"><Link to="/contact?intent=Enter%20a%20team">Enter a team <span><Arrow dir="upright"/></span></Link><Link to="/contact?intent=Host%20an%20event">Host an event <span><Arrow dir="upright"/></span></Link><Link to="/contact?intent=Partnership">Discuss a partnership <span><Arrow dir="upright"/></span></Link><details><summary>Is this a confirmed registration?</summary><p>No. This starts an enquiry. Corpverse will confirm availability and event details separately.</p></details><details><summary>Where can I see past events?</summary><p>The tournaments archive records available editions and published event information.</p></details></div></section>}
