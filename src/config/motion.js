export const breakpoints = Object.freeze({ small: 480, tablet: 768, desktop: 1024, wide: 1280 })
export const reducedMotion = '(prefers-reduced-motion: reduce)'
export const timing = Object.freeze({
  line: 0.9, lineStagger: 0.1, image: 1, surface: 0.6, easeOut: 'power3.out',
  scrub: 0.6, stickyTop: 96, marquee: 30,
})
export const motion = Object.freeze({
  easeOut: [0.16, 1, 0.3, 1],
  easeInOut: [0.76, 0, 0.24, 1],
  route: Object.freeze({ enter: 0.72, exit: 0.62, delay: 0.06 }),
  menu: Object.freeze({ enter: 0.72, exit: 0.56, line: 0.82, stagger: 0.045 }),
  reveal: Object.freeze({ duration: 1, line: 1.1, stagger: 0.09 }),
  overlay: Object.freeze({ enter: 0.5, exit: 0.34 }),
})
export const print = Object.freeze({
  ink: [18 / 255, 18 / 255, 15 / 255], paper: [233 / 255, 214 / 255, 196 / 255],
  radius: 64, push: 900, fade: 2.2, damping: 0.45, cutoff: 0.004,
})
