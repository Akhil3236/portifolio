import { useEffect, useRef, useState } from 'react'

// Counts a value like "20+" up from 0 the first time it scrolls into view.
// Renders the final value first, so it’s correct without JS or with reduced motion.
export default function Counter({ value, duration = 1400 }) {
  const match = /^(\d+)(.*)$/.exec(value)
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''
  const [n, setN] = useState(target)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (target === null || !el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    let frame = 0
    setN(0)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setN(Math.round(eased * target))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target, duration])

  if (target === null) return value
  return (
    <span ref={ref} className="counter">
      {n}
      {suffix}
    </span>
  )
}
