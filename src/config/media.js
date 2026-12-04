import { instagramPhoto, instagramReels } from './instagramMedia'

export const homepageMedia = Object.freeze({
  heroPhoto: instagramPhoto.team,
  heroVideo: '/media/gallery/Four_adults_playing_padel_tennis_4af0903f.mp4',
  programs: ['event-court', 'group-photo', 'badminton-courts', 'team'].map(id => instagramPhoto[id]),
  process: ['courtside', 'registration', 'badminton', 'fans'].map(id => instagramPhoto[id]),
  about: instagramPhoto['white-team'],
  participation: ['event-court', 'badminton-courts', 'group-photo'].map(id => instagramPhoto[id]),
  showcaseReels: instagramReels.slice(0, 2),
})
