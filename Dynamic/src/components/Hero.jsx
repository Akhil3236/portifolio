import { Link } from 'react-router-dom'
import { CalendarDays, ArrowDown } from 'lucide-react'
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiTypescript, SiNextdotjs,
  SiPostgresql, SiRedis, SiDocker, SiGit, SiAmazonwebservices, SiStripe, SiWordpress,
  SiThreedotjs, SiSocketdotio, SiPhp,
} from 'react-icons/si'
import { profile } from '../data/content'
import { socialLinks } from '../data/socials'
import { calButtonProps } from '../lib/cal'
import { useTypewriter } from '../lib/hooks'
import DeskScene from './DeskScene.jsx'

const marquee = [
  ['Node.js', SiNodedotjs], ['TypeScript', SiTypescript], ['JavaScript', SiJavascript],
  ['Express', SiExpress], ['Next.js', SiNextdotjs], ['PostgreSQL', SiPostgresql],
  ['MongoDB', SiMongodb], ['Redis', SiRedis], ['Docker', SiDocker], ['AWS', SiAmazonwebservices],
  ['Stripe', SiStripe], ['WordPress', SiWordpress], ['PHP', SiPhp], ['Socket.IO', SiSocketdotio],
  ['React', SiReact], ['Three.js', SiThreedotjs], ['Git', SiGit],
]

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

        <DeskScene />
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
