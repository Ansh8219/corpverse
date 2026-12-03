import { sportsImagery } from '../config/sportsImagery'

// ─────────────────────────────────────────────────────────────
//  CORPVERSE UAE — all site content lives here.
//  Media files go in /public/media (paths below start with /media/...).
// ─────────────────────────────────────────────────────────────

export const brand = {
  name: 'Corpverse UAE',
  short: 'Corpverse',
  tagline: "Dubai's corporate sports community.",
  location: 'Dubai, United Arab Emirates',
  venue: 'Danube Sports World',
  city: 'Dubai',
  instagram: 'https://www.instagram.com/corpverse_uae',
  instagramHandle: '@corpverse_uae',
  // These placeholders remain in configuration for easy client replacement,
  // but are never exposed until the details have been verified.
  contactVerified: false,
  email: 'hello@corpverse.ae',
  phone: '+971 50 000 0000',
  whatsapp: '971500000000', // digits only, used for wa.me link
}

export const nav = [
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/for-companies', label: 'For Companies' },
  { to: '/about', label: 'About' },
  { to: '/media', label: 'Media' },
  { to: '/contact', label: 'Contact' },
]

// Official Instagram embeds (paste more post / reel links here)
export const instagramPosts = [
  'https://www.instagram.com/reel/DTNLxAUCCOi/',
  'https://www.instagram.com/p/DXol2MWiGN5/',
]

export const hero = {
  rotating: ['Padel', 'Cricket', 'Football', 'Pickleball', 'Basketball'],
  sub: 'Corpverse hosts and manages large-scale corporate tournaments in Dubai — with the formats, tools and match-day energy organisations need.',
  video: '/media/hero.mp4',
  poster: '/media/hero-poster.jpg',
}

export const statement =
  'We turn offices into teams and colleagues into rivals. Padel cups, cricket cups and multi-sport fiestas — run end to end, so your people just show up and play.'

export const stats = [
  { value: 5, label: 'Padel Cup editions' },
  { value: 24, label: 'Teams per cup' },
  { value: 7, label: 'Sports on offer' },
  { value: 3000, prefix: 'AED', label: 'Prize pool · Padel Cup 4.0' },
]

export const sports = [
  { slug: 'padel', name: 'Padel', note: 'The flagship. Five editions of the Corpverse Padel Cup and counting.', tags: ['Doubles', 'Categories D / C-', 'Group + knockout'], image: '/media/sports/padel.jpg' },
  { slug: 'cricket', name: 'Cricket', note: 'Fast 8-over cricket built for corporate squads.', tags: ['8 overs', 'Squads', 'Cricket Cup'], image: '/media/sports/cricket.jpg' },
  { slug: 'football', name: 'Football', note: 'Small-sided, high-tempo corporate football.', tags: ['5s / 7s', 'Mixed squads'], image: '/media/sports/football.jpg' },
  { slug: 'basketball', name: 'Basketball', note: 'Inter-company hoops on indoor courts.', tags: ['3x3 / 5x5'], image: '/media/sports/basketball.jpg' },
  { slug: 'volleyball', name: 'Volleyball', note: 'Team showdowns that get the whole office cheering.', tags: ['6-a-side'], image: '/media/sports/volleyball.jpg' },
  { slug: 'badminton', name: 'Badminton', note: 'Singles and doubles brackets for every level.', tags: ['Singles', 'Doubles'], image: '/media/sports/badminton.jpg' },
  { slug: 'pickleball', name: 'Pickleball', note: 'The fastest-growing racket sport, now corporate.', tags: ['Doubles'], image: '/media/sports/pickleball.jpg' },
]

export const events = [
  {
    slug: 'padel-cup-5',
    edition: '5.0',
    title: 'Padel Cup 5.0',
    sport: 'Padel',
    date: '11 Oct 2026',
    venue: 'Danube Sports World, Dubai',
    tag: 'Latest',
    facts: [
      ['Category', 'D / C-'],
      ['Format', 'Minimum 3 matches per team'],
      ['Entry', 'AED 255 per player'],
    ],
    summary: 'The fifth edition of the Corpverse Padel Cup — a one-day corporate padel tournament for D and C- category players, with every team guaranteed at least three matches.',
    image: '/media/events/padel-cup-5-illustration.webp',
    illustrationAlt: 'Padel player reaching for a volley',
  },
  {
    slug: 'padel-cup-4',
    edition: '4.0',
    title: 'Padel Cup 4.0',
    sport: 'Padel',
    date: '30 Aug & 13 Sep 2026',
    venue: 'Danube Sports World, Dubai',
    facts: [
      ['Teams', '24'],
      ['Prize', 'AED 3,000 cash'],
      ['Includes', 'Jerseys, medals & trophies'],
    ],
    summary: 'Twenty-four corporate teams across two match days, competing for an AED 3,000 cash prize, with jerseys, medals and trophies for the winners.',
    image: '/media/events/padel-cup-4-illustration.webp',
    illustrationAlt: 'Players raising a trophy together',
  },
  {
    slug: 'padel-cup-3',
    edition: '3.0',
    title: 'Padel Cup — Edition 3',
    sport: 'Padel',
    date: '14 Jun 2026',
    venue: 'Danube Sports World, Dubai',
    facts: [['Format', 'Corporate padel']],
    summary: 'The third edition of the Corpverse Padel Cup, bringing corporate teams back onto the court at Danube Sports World.',
    image: '/media/events/padel-cup-3-illustration.webp',
    illustrationAlt: 'Padel player returning a low ball',
  },
  {
    slug: 'season-2',
    edition: '2.0',
    title: 'Season 2.0',
    sport: 'Multi-sport',
    date: '16–17 May 2026',
    venue: 'Danube Sports World, Dubai',
    facts: [['Format', 'Two-day tournament']],
    summary: 'A two-day Corpverse weekend of corporate competition.',
    image: '/media/events/season-2-illustration.webp',
    illustrationAlt: 'Padel players posing together on court',
  },
  {
    slug: 'sports-fiesta-cricket-cup',
    edition: '1.0',
    title: 'Sports Fiesta & Cricket Cup',
    sport: 'Cricket',
    date: '24–25 Jan 2026',
    venue: 'Dubai',
    facts: [
      ['Format', 'Multi-sport fiesta'],
      ['Cricket', '8-over cup'],
    ],
    summary: 'Where it started for 2026 — a two-day multi-sport fiesta headlined by an 8-over corporate cricket cup.',
    image: '/media/corpverse/sports/cricket.webp',
    illustrationAlt: 'Indoor cricket batter playing a shot',
  },
]

export const news = {
  label: 'Announcement',
  title: 'New Corpverse studio at Ansar Gallery, Dubai',
  text: 'Studio inauguration with Renjith Unni — 28 September 2026.',
}

export const celebrity = {
  kicker: 'Featured appearance',
  first: 'Rannvijay',
  last: 'Singha',
  text: 'Corpverse events have featured Rannvijay Singha — bringing the Roadies energy to the corporate arena.',
  image: '/media/rannvijay.jpg',
  video: '/media/rannvijay.mp4',
}

export const partners = [
  'InsuranceMarket.ae',
  'UAE Sports For All Federation',
  'BE.FIT',
  'Maulee World',
  'House of Biryani',
]

export const about = {
  intro: 'Corpverse brings Dubai’s workplaces together through sport. We organise intercompany tournaments, private leagues and company sports days, from team registration to the final match.',
  pillars: [
    { title: 'Compete', text: 'Play in a format suited to your team, with clear rules and skill categories where available.' },
    { title: 'Connect', text: 'Get to know your colleagues outside work and meet teams from other companies across Dubai.' },
    { title: 'Celebrate', text: 'Share the match-day moments with your team and celebrate the results together.' },
  ],
  venue: {
    name: 'Danube Sports World',
    text: 'Our home court. Indoor, air-conditioned, multi-sport — padel courts, cricket nets, football pitches and more under one roof in Dubai.',
    image: '/media/venue.jpg',
  },
}

export const companies = {
  intro: 'Plan a company cup, league or sports day in Dubai. Tell us how many people are playing and what you want to run. We’ll help shape the format and organise match day.',
  formats: [
    { title: 'Inter-corporate cups', text: 'Enter a team into an open Corpverse Cup and compete against companies across Dubai.' },
    { title: 'Private company leagues', text: 'Department vs department. Your own league, your own branding, run by us.' },
    { title: 'Sports days & fiestas', text: 'Multi-sport days for the whole office — every fitness level welcome.' },
    { title: 'Sponsorship & activations', text: 'Put your brand on the court, the jerseys and the content.' },
  ],
  features: [
    { title: 'Team registration', text: 'Companies sign up, add rosters and pay online.' },
    { title: 'Auto fixtures', text: 'Groups, leagues and knockout brackets in seconds.' },
    { title: 'Live scores', text: 'Real-time scoring players follow on their phones.' },
    { title: 'Skill categories', text: 'Divisions so every match is competitive.' },
    { title: 'Leaderboards', text: 'Standings, top performers and MVPs after every match.' },
    { title: 'HR reports', text: 'Participation and engagement data for leadership.' },
  ],
  process: [
    { title: 'Tell us what you’re planning', text: 'Share your sport, team size and preferred dates.' },
    { title: 'Confirm the format', text: 'Agree the venue and schedule, then register your players.' },
    { title: 'Show up and play', text: 'We coordinate the fixtures, officials and scoring on match day.' },
    { title: 'Celebrate the result', text: 'Review the standings and recognise your teams at the finish.' },
  ],
}

export const gallery = sportsImagery

export const enquiry = {
  types: [
    'Register a team for the next Padel Cup',
    'Register a team for a Cricket Cup',
    'Host a tournament for my company',
    'Sponsorship / partnership',
    'Something else',
  ],
  sports: ['Padel', 'Cricket', 'Football', 'Basketball', 'Volleyball', 'Badminton', 'Pickleball', 'Multi-sport'],
  sizes: ['Under 20', '20 – 50', '50 – 200', '200 – 500', '500+'],
}
