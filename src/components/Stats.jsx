import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { stats } from '../data/content'

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / 1600, 1)
      setN(Math.round(value * (1 - Math.pow(1 - p, 4))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return <span ref={ref}>{n.toLocaleString()}</span>
}

export default function Stats() {
  return (
    <section className="stats">
      {stats.map((s, i) => (
        <div className="stats__cell" key={s.label}>
          <span className="mono">{String(i + 1).padStart(2, '0')} / {String(stats.length).padStart(2, '0')}</span>
          <strong className="display">
            {s.prefix && <small>{s.prefix}</small>}
            <Counter value={s.value} />
          </strong>
          <p>{s.label}</p>
        </div>
      ))}
    </section>
  )
}
