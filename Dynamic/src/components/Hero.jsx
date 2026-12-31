import { Link } from 'react-router-dom'
import { CalendarDays, ArrowDown, MapPin } from 'lucide-react'
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiTypescript, SiNextdotjs,
  SiTailwindcss, SiPython, SiOpenjdk, SiCplusplus, SiGit, SiAmazonwebservices, SiStripe,
  SiMysql, SiFigma,
} from 'react-icons/si'
import { profile } from '../data/content'
import { socialLinks } from '../data/socials'
import { calButtonProps } from '../lib/cal'
import { useTypewriter } from '../lib/hooks'

const marquee = [
  ['JavaScript', SiJavascript], ['TypeScript', SiTypescript], ['React', SiReact],
  ['Next.js', SiNextdotjs], ['Node.js', SiNodedotjs], ['Express', SiExpress],
  ['MongoDB', SiMongodb], ['MySQL', SiMysql], ['Stripe', SiStripe], ['Tailwind', SiTailwindcss],
  ['Python', SiPython], ['Java', SiOpenjdk], ['C++', SiCplusplus], ['Git', SiGit],
  ['AWS', SiAmazonwebservices], ['Figma', SiFigma],
]

function CodeCard() {
  return (
    <div className="code-card" aria-hidden="true">
      <div className="code-card__bar">
        <span /><span /><span />
        <em>akhil.js</em>
      </div>
      <pre className="code-card__body">
        <code>
          <span className="c-k">const</span> <span className="c-v">akhil</span> = {'{'}{'\n'}
          {'  '}<span className="c-p">role</span>: <span className="c-s">"Full Stack Developer"</span>,{'\n'}
          {'  '}<span className="c-p">base</span>: <span className="c-s">"NIT Srinagar"</span>,{'\n'}
          {'  '}<span className="c-p">stack</span>: [<span className="c-s">"React"</span>, <span className="c-s">"Node"</span>, <span className="c-s">"Express"</span>, <span className="c-s">"MongoDB"</span>],{'\n'}
          {'  '}<span className="c-p">loves</span>: <span className="c-s">"payments, APIs, clean UI"</span>,{'\n'}
          {'  '}<span className="c-p">shipped</span>: <span className="c-n">10</span>,{'\n'}
          {'  '}<span className="c-f">build</span>(<span className="c-v">idea</span>) {'{'}{'\n'}
          {'    '}<span className="c-k">return</span> <span className="c-v">idea</span>.<span className="c-f">ship</span>();{'\n'}
          {'  '}{'}'},{'\n'}
          {'}'};<span className="caret" />
        </code>
      </pre>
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

        <div className="hero__visual">
          <CodeCard />
        </div>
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
