// One arrow for the whole site: 16px, 1.5 stroke, inherits text colour.
export default function Arrow({ dir = 'right', size = 16 }) {
  const rotate = { right: 0, down: 90, up: -90, upright: -45 }[dir] ?? 0
  return (
    <svg className="arrow" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: `rotate(${rotate}deg)`, flex: 'none', verticalAlign: '-0.125em' }}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  )
}
