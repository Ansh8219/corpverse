import { useState } from 'react'
import Arrow from './Arrow'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react'
import Img from './Img'

// Big typographic list of events; a preview card follows the cursor on hover.
export default function EventList({ items }) {
  const [active, setActive] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 30 })
  const sy = useSpring(y, { stiffness: 250, damping: 30 })

  const onMove = (e) => {
    x.set(e.clientX)
    y.set(e.clientY)
  }

  return (
    <div className="elist" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
      {items.map((e, i) => (
        <Link
          to={`/tournaments/${e.slug}`}
          className="erow"
          key={e.slug}
          onMouseEnter={() => setActive(i)}
          data-cursor="View"
        >
          <span className="erow__no mono">{e.sport}</span>
          <span className="erow__title display">
            {e.title}
            {e.tag && <em className="mono">{e.tag}</em>}
          </span>
          <span className="erow__date">{e.date}</span>
          <span className="erow__arrow"><Arrow/></span>
        </Link>
      ))}

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="epreview"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.3 }}
          >
            <Img src={items[active].image} alt="" className="cover" />
            <div className="epreview__card">
              <span className="mono">Edition</span>
              <strong className="display">{items[active].edition}</strong>
              <span className="mono">{items[active].venue}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
