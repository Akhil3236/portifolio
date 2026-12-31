import { Link } from 'react-router-dom'
import { CalendarDays, ArrowDown, MapPin, Receipt, Puzzle, Server } from 'lucide-react'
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

// Highlights pulled from real experience (see data/content.js)
const highlights = [
  { Icon: Server, title: '20+ REST APIs', text: 'built and optimized', pos: 'a' },
  { Icon: Receipt, title: 'Payments and invoicing', text: 'Mollie, Stripe, Exact Online', pos: 'b' },
  { Icon: Puzzle, title: '7 custom plugins', text: 'for FluentCart and Mollie', pos: 'c' },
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
  return (
    <div className="hero__visual" aria-hidden="true">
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
  const role = useTypewriter(profile.roles)

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="pill">
            <MapPin size={14} aria-hidden="true" /> {profile.location}
          </p>
          <h1 className="hero__title">
            Hi, I'm <span className="grad">{profile.name}</span>
          </h1>
          <p className="hero__role" aria-label={profile.roles.join(', ')}>
            <span aria-hidden="true">
              {role}
              <span className="type-caret" />
            </span>
          </p>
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
          </div>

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
