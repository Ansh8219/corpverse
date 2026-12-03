import { sportsImage } from '../config/sportsImagery'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import EnquiryForm from '../components/EnquiryForm'
import { Reveal } from '../components/Reveal'
import { brand } from '../data/content'

export default function Contact() {
  return (
    <Page title="Contact">
      <PageHero image={sportsImage["courtside-strategy"]} index="05" kicker="Register · Host · Partner" title="Get in touch" />
      <section className="contact wrap">
        <Reveal className="contact__info">
          <p className="lead">Register a team for the next cup, host a tournament for your company, or partner with Corpverse. We reply within 24 hours.</p>
          <dl>
            {brand.contactVerified && <div><dt className="mono">WhatsApp</dt><dd><a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">{brand.phone}</a></dd></div>}
            {brand.contactVerified && <div><dt className="mono">Email</dt><dd><a href={`mailto:${brand.email}`}>{brand.email}</a></dd></div>}
            <div><dt className="mono">Instagram</dt><dd><a href={brand.instagram} target="_blank" rel="noreferrer">{brand.instagramHandle}</a></dd></div>
            <div><dt className="mono">Home court</dt><dd>{brand.venue}, {brand.city}</dd></div>
          </dl>
        </Reveal>
        <Reveal className="contact__form" delay={0.1}>
          <EnquiryForm />
        </Reveal>
      </section>
    </Page>
  )
}
