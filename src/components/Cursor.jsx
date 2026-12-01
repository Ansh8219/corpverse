import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMedia } from '../lib/useMedia'

export default function Cursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const owner = useRef(null)

  useEffect(() => {
    if (!fine) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target.closest?.('a, button, [data-cursor]')
      if (owner.current === t) return
      owner.current = t
      setHover(!!t)
      setLabel(t?.dataset?.cursor || '')
    }
    window.addEventListener('mousemove', move)
    return () => {
      owner.current = null
      window.removeEventListener('mousemove', move)
    }
  }, [fine, x, y])

  if (!fine) return null
  return (
    <motion.div
      className={`cursor ${hover ? 'cursor--hover' : ''} ${label ? 'cursor--label' : ''}`}
      style={{ x: sx, y: sy }}
      aria-hidden="true"
    >
      <span>{label}</span>
    </motion.div>
  )
}
