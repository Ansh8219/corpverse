// Infinite horizontal marquee.
export default function Marquee({ items, sep = '✕', className = '', speed = 40, reverse = false }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {row.map((t, i) => (
          <span key={i}>{t}<b>{sep}</b></span>
        ))}
      </div>
    </div>
  )
}
