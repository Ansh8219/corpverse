import { motion } from 'motion/react'

// Padel court (20m x 10m) line drawing, animated on load.
const lines = [
  'M0 0 H200 V100 H0 Z', // outer
  'M100 -4 V104', // net
  'M30.5 0 V100', // service line (6.95m from net)
  'M169.5 0 V100',
  'M30.5 50 H169.5', // centre service line
]

export default function CourtLines({ play = true, className = '' }) {
  return (
    <svg className={`court ${className}`} viewBox="-2 -6 204 112" fill="none" aria-hidden="true">
      {lines.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth={i === 1 ? 0.9 : 0.5}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={play ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 2.2, delay: 0.2 + i * 0.18, ease: [0.65, 0, 0.35, 1] }}
        />
      ))}
    </svg>
  )
}
