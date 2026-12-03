import { sportsImage } from './sportsImagery'

export const homepageMedia = Object.freeze({
  heroVideo: '/media/gallery/Four_adults_playing_padel_tennis_4af0903f.mp4',
  programs: ['padel-cup', 'padel-league', 'volleyball', 'welcome-booth'].map(id => sportsImage[id]),
  process: ['courtside-strategy', 'welcome-booth', 'padel-rally', 'post-match'].map(id => sportsImage[id]),
  about: sportsImage['post-match'],
  participation: ['padel-volley', 'volleyball', 'welcome-booth'].map(id => sportsImage[id]),
  gallery: ['padel-rally', 'volleyball', 'padel-league'].map(id => sportsImage[id]),
})
