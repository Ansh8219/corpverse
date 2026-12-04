import { Lines } from './Reveal'
import { motion } from 'motion/react'
import { motion as motionConfig } from '../config/motion'

export default function PageHero({ index, kicker, title, intro, image, className = '', imageClassName = '', children }) {
  return (
    <section className={`phero wrap${image ? ' phero--image' : ''} ${className}`.trim()}>
      {image && <img className={`phero__image ${imageClassName}`.trim()} src={image.src} width={image.width} height={image.height} alt="" fetchPriority="high" />}
      {(index || kicker) && (
        <div className="phero__meta mono">
          <span>{index}</span>
          <span>{kicker}</span>
          <span>Corpverse UAE</span>
        </div>
      )}
      <motion.div
        className="phero__title"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: motionConfig.easeOut, delay: 0.28 }}
      >
        <h1 className="display">{title}</h1>
      </motion.div>
      {(intro || children) && (
        <div className="phero__row">
          {intro && <Lines as="p" className="phero__intro" lines={Array.isArray(intro) ? intro : [intro]} delay={0.5} />}
          {children}
        </div>
      )}
    </section>
  )
}
