import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'
import { getTheme, setTheme, useTheme } from '../lib/theme'

export default function ThemeToggle() {
  const theme = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  const onClick = (e) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) {
      setTheme(next)
      return
    }
    // Circular reveal of the new theme, growing out from the button.
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(getTheme() === 'dark' ? 'light' : 'dark'))
    })
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }

  return (
    <button type="button" className="theme-toggle" onClick={onClick} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <Sun size={18} className="theme-toggle__sun" aria-hidden="true" />
      <Moon size={18} className="theme-toggle__moon" aria-hidden="true" />
    </button>
  )
}
