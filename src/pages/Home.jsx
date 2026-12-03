import { useEffect } from 'react'
import Page from '../components/Page'
import IndoorSports from '../home/IndoorSports'
import { HeroSection, CredibilitySection, ProgramsSection, EnquiryFinder, ProcessSection, AboutSection, ParticipationSection, JournalSection, ContactSection } from '../home/HomeSections'
import '../home/home.css'

export default function Home() {
  useEffect(() => {
    document.body.classList.add('home-v2')
    if (import.meta.env.DEV) {
      const section = Number(new URLSearchParams(location.search).get('section'))
      const capture = new URLSearchParams(location.search).get('capture') === '1'
      if (capture && section > 0) document.querySelectorAll('.cvh-home>section').forEach((node, index) => { if (index !== section - 1) node.style.display = 'none' })
      else if (section > 0) setTimeout(() => document.querySelectorAll('.cvh-home>section')[section - 1]?.scrollIntoView(), 500)
    }
    return () => document.body.classList.remove('home-v2')
  }, [])
  return <Page><div className="cvh-home"><HeroSection/><CredibilitySection/><ProgramsSection/><IndoorSports/><EnquiryFinder/><ProcessSection/><AboutSection/><ParticipationSection/><JournalSection/><ContactSection/></div></Page>
}
