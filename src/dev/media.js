import courtStill from './media/court-study.webp'
import courtPoster from './media/court-loop-poster.webp'
import courtFilm from './media/court-loop.webm'

// Original procedural artwork for the development route. Replace these records
// with approved first-party media when testing the final Corpverse assets.
export const labMedia = {
  print: {
    src: courtStill,
    alt: 'Procedural overhead study of a teal padel racket and yellow ball on a terracotta court.',
    width: 1280,
    height: 1600,
    focalPoint: [0.5, 0.5],
  },
  film: {
    src: courtFilm,
    poster: courtPoster,
    alt: 'A yellow ball arcs past a teal padel racket in an original animated court study.',
    width: 960,
    height: 540,
    type: 'video/webm',
  },
}
