import { homepageMedia } from './media'

// Presentation consumes this schema; motion and rendering code contain no copy.
// These original development assets are temporary and deliberately flagged.
export const homeContent = Object.freeze({
  hero: { eyebrow: 'Sports event agency · Dubai, UAE', title: ['Play for', 'your company.'], deck: 'We organise cricket, pickleball, padel, and multi-sport events in Dubai.', cta: { label: 'Explore tournaments', to: '/tournaments' }, video: homepageMedia.heroVideo },
  credibility: { figure: 24, heading: 'teams. One Padel Cup.', text: 'For Padel Cup 4.0, Corpverse announced six groups and an AED 3,000 prize across two match days.', cta: { label: 'Inside Padel Cup 4.0', to: '/tournaments/padel-cup-4' }, proofs: [['Edition','Padel Cup 4.0'],['Groups','Six'],['Prize','AED 3,000'],['Match days','Two']], marquee: ['Cricket','Pickleball','Padel','Football','Badminton','Basketball','Volleyball','Table Tennis'] },
  programs: [['Cups','Intercompany tournaments','/tournaments'],['Leagues','Private company leagues','/for-companies'],['Sports days','Multi-sport company events','/for-companies'],['Partnerships','Brand and event partnerships','/contact']].map(([title,detail,to])=>({title,detail,to})),
  process: [['Enquire','Tell us your sport, team size and preferred format.'],['Register','Confirm the event details and your company team.'],['Compete','Arrive ready for a professionally run match day.'],['Celebrate','Share the result with the community on and off court.']],
  participation: [['01','View a cup','Review the historical Padel Cup 5.0 format.','View cup details','/tournaments/padel-cup-5','Historical record'],['02','Plan an event','Ask about a corporate cup, league or sports day.','Plan an event','/for-companies','Custom scope'],['03','Build a partnership','Discuss a brand or event partnership with Corpverse.','Discuss partnership','/contact','By enquiry']].map(([no,title,text,cta,to,meta])=>({no,title,text,cta,to,meta})),
  media: homepageMedia,
})
