import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, FileText } from 'lucide-react'
import { useActiveSection } from '../lib/hooks'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'setup', label: 'Setup' },
  { id: 'contact', label: 'Contact' },
]
// Every section on the page, so the highlight clears on ones not in the menu.
const ids = ['top', 'about', 'experience', 'projects', 'skills', 'setup', 'activity', 'contact']

export default function Nav() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(onHome ? ids : [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  const go = (e, id) => {
    setOpen(false)
    if (!onHome) return // let the router navigate to /#id
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth' })
    window.history.replaceState(null, '', id ? `#${id}` : '/')
  }

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <Link
          to="/"
          className="nav__logo"
          aria-label="Akhil Tuluri, home"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              window.history.replaceState(null, '', '/')
            }
          }}
        >
          AT<span>.</span>
        </Link>

        <nav className={`nav__menu ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <Link
                  to={{ pathname: '/', hash: `#${l.id}` }}
                  onClick={(e) => go(e, l.id)}
                  className={active === l.id ? 'is-active' : ''}
                  aria-current={active === l.id ? 'true' : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/resume" className="btn btn--primary btn--sm nav__cta">
            <FileText size={16} aria-hidden="true" /> Resume
          </Link>
        </nav>

        <div className="nav__end">
          <ThemeToggle />
        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </div>
    </header>
  )
}
