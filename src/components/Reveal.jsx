import { motion } from 'motion/react'
import { motion as motionConfig } from '../config/motion'

// Fade + rise when scrolled into view.
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: motionConfig.reveal.duration, ease: motionConfig.easeOut, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

// Each line slides up from behind a mask.
export function Lines({ lines, className = '', delay = 0, as: Tag = 'h2', play }) {
  const animateProps = play === undefined
    ? { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
    : { animate: play ? 'show' : 'hide' }
  return (
    <Tag className={className}>
      <motion.span className="lines" initial="hide" {...animateProps}>
        {lines.map((l, i) => (
          <span className="line" key={i}>
            <motion.span
              className="line__in"
              variants={{ hide: { y: '110%' }, show: { y: '0%' } }}
              transition={{ duration: motionConfig.reveal.line, ease: motionConfig.easeOut, delay: delay + i * motionConfig.reveal.stagger }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
