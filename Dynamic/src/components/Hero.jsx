import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, ArrowDown, Receipt, Server } from 'lucide-react'
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiTypescript, SiNextdotjs,
  SiPostgresql, SiRedis, SiDocker, SiGit, SiAmazonwebservices, SiStripe, SiWordpress,
  SiThreedotjs, SiSocketdotio, SiPhp,
} from 'react-icons/si'
import avatar from '../assets/profile.webp'
import { profile } from '../data/content'
import { socialLinks } from '../data/socials'
import { calButtonProps } from '../lib/cal'
import { useTypewriter } from '../lib/hooks'

const marquee = [
  ['Node.js', SiNodedotjs], ['TypeScript', SiTypescript], ['JavaScript', SiJavascript],
  ['Express', SiExpress], ['Next.js', SiNextdotjs], ['PostgreSQL', SiPostgresql],
  ['MongoDB', SiMongodb], ['Redis', SiRedis], ['Docker', SiDocker], ['AWS', SiAmazonwebservices],
  ['Stripe', SiStripe], ['WordPress', SiWordpress], ['PHP', SiPhp], ['Socket.IO', SiSocketdotio],
  ['React', SiReact], ['Three.js', SiThreedotjs], ['Git', SiGit],
]

// Tech logos on the two orbit rings: [name, icon, brand color]
const innerOrbit = [
  ['Node.js', SiNodedotjs, '#5fa04e'],
  ['PostgreSQL', SiPostgresql, '#6b9ed6'],
  ['Redis', SiRedis, '#ff4438'],
  ['Docker', SiDocker, '#2496ed'],
]
const outerOrbit = [
  ['TypeScript', SiTypescript, '#3178c6'],
  ['AWS', SiAmazonwebservices, '#ff9900'],
  ['Stripe', SiStripe, '#7a73ff'],
  ['MongoDB', SiMongodb, '#47a248'],
  ['React', SiReact, '#61dafb'],
  ['WordPress', SiWordpress, '#5aa6d6'],
]

// Two highlights, placed in the corners outside the orbit so nothing overlaps.
const highlights = [
  { Icon: Receipt, title: 'Payments and invoicing', text: 'Mollie, Stripe, Exact Online', pos: 'a' },
  { Icon: Server, title: '20+ REST APIs', text: 'built and optimized', pos: 'b' },
]

function Orbit({ items, variant }) {
  return (
    <div className={`orbit orbit--${variant}`} style={{ '--n': items.length }}>
      {items.map(([name, Icon, color], i) => (
        <span key={name} className="orbit__item" style={{ '--i': i }}>
          <span className="orbit__fix">
            <span className="orbit__chip" style={{ color }} title={name}>
              <Icon />
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}

function HeroVisual() {
  const ref = useRef(null)

  // Depth parallax: layers drift with the pointer by different amounts.
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    const hero = el?.closest('.hero')
    if (!fine || reduce || !el || !hero) return
    let frame = 0
    const onMove = (e) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const r = el.getBoundingClientRect()
        const px = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
        const py = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
        el.style.setProperty('--px', px.toFixed(3))
        el.style.setProperty('--py', py.toFixed(3))
      })
    }
    const onLeave = () => {
      el.style.setProperty('--px', 0)
      el.style.setProperty('--py', 0)
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className="hero__visual" aria-hidden="true" ref={ref}>
      <Orbit items={outerOrbit} variant="outer" />
      <Orbit items={innerOrbit} variant="inner" />
      <div className="hero-avatar">
        <img src={avatar} alt="" width="240" height="240" fetchPriority="high" decoding="async" />
      </div>
      {highlights.map(({ Icon, title, text, pos }) => (
        <div key={title} className={`float-card float-card--${pos}`}>
          <span className="float-card__icon">
            <Icon size={18} />
          </span>
          <span>
            <strong>{title}</strong>
            <small>{text}</small>
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Hero() {
  const thing = useTypewriter(profile.builds)

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="pill pill--status">
            <span className="status-dot" aria-hidden="true" />
            {profile.current}
          </p>
          <h1 className="hero__title">
            Hi, I’m {profile.firstName}.
            <span className="hero__title-line">
              I build{' '}
              <span className="sr-only">{profile.builds.join(', ')}</span>
              <span className="grad hero__rotator" aria-hidden="true">
                {thing}
                <span className="type-caret" />
              </span>
            </span>
          </h1>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" {...calButtonProps}>
              <CalendarDays size={18} aria-hidden="true" /> Book a call
            </button>
            <Link
              to={{ pathname: '/', hash: '#projects' }}
              className="btn btn--ghost"
              onClick={(e) => {
                const el = document.getElementById('projects')
                if (!el) return
                e.preventDefault()
                el.scrollIntoView({ behavior: 'smooth' })
                window.history.replaceState(null, '', '#projects')
              }}
            >
              View my work <ArrowDown size={16} aria-hidden="true" />
            </Link>
            <ul className="socials socials--hero">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroVisual />
      </div>

      <div className="marquee" aria-label="Tech I work with">
        <ul className="marquee__track">
          {[...marquee, ...marquee].map(([name, Icon], i) => (
            <li key={i} aria-hidden={i >= marquee.length ? 'true' : undefined}>
              <Icon aria-hidden="true" /> {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
