import { useLayoutEffect, useRef } from 'react'

// Scales a single line of text so it exactly fills its parent's width.
export default function FitText({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    const parent = el.parentElement
    const fit = () => {
      el.style.fontSize = '100px'
      const cs = getComputedStyle(parent)
      const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      el.style.fontSize = `${(100 * avail) / el.scrollWidth}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(parent)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [children])
  return (
    <Tag ref={ref} className={`fit ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
