import courtStill from '../dev/media/court-study.webp'
import courtPoster from '../dev/media/court-loop-poster.webp'
import courtFilm from '../dev/media/court-loop.webm'

const pendingImage = (id, alt, focalPoint = [.5, .5]) => Object.freeze({
  id, status: 'awaiting-approved-master', temporary: true, src: courtStill,
  sources: [], width: 1280, height: 1600, alt, focalPoint,
})

export const homepageMedia = Object.freeze({
  hero: Object.freeze({ id: 'hero-match-film', status: 'awaiting-approved-master', temporary: true, src: courtFilm, desktop: courtFilm, mobile: courtFilm, poster: courtPoster, type: 'video/webm' }),
  programs: ['cup photograph','league photograph','sports-day team photograph','partnership activation photograph'].map((label,i)=>pendingImage(`program-${i+1}`,`Temporary court study. Approved Corpverse ${label} required.`)),
  process: ['event briefing','team check-in','match action','trophy or team celebration'].map((label,i)=>pendingImage(`process-${i+1}`,`Temporary court study. Approved Corpverse ${label} photograph required.`)),
  about: pendingImage('warm-community','Temporary court study. Approved identified Corpverse community or organiser portrait required.',[.5,.42]),
  journal: [pendingImage('warm-season-2','Temporary court study. Approved Season 2 team photograph required.',[.4,.5]),pendingImage('warm-edition-3','Temporary court study. Approved Edition 3 on-court photograph required.',[.52,.48]),pendingImage('warm-cup-4','Temporary court study. Approved Padel Cup 4.0 trophy or reaction photograph required.',[.62,.46])],
})
