import FitText from './FitText'
import { Lines } from './Reveal'
import { motion } from 'motion/react'
import { motion as motionConfig } from '../config/motion'

// Big page header: index number, kicker, fit-to-width title, intro.
export default function PageHero({ index, kicker, title, intro, children }) {
  return (
    <section className="phero wrap">
      <div className="phero__meta mono">
        <span>{index}</span>
        <span>{kicker}</span>
        <span>Corpverse UAE</span>
      </div>
      <motion.div
        className="phero__title"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: motionConfig.easeOut, delay: 0.28 }}
      >
        <FitText as="h1" className="display">{title}</FitText>
      </motion.div>
      {(intro || children) && (
        <div className="phero__row">
          {intro && <Lines as="p" className="phero__intro" lines={[intro]} delay={0.5} />}
          {children}
        </div>
      )}
    </section>
  )
}
