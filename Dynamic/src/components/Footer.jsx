import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/content'
import { socialLinks } from '../data/socials'

const sections = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['setup', 'Setup'],
  ['contact', 'Contact'],
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="nav__logo">
              AT<span>.</span>
            </Link>
            <p>
              {profile.role} building payment, invoicing and API systems. Based in {profile.location}, working
              remotely.
            </p>
            <a href={`mailto:${profile.email}`} className="link">
              {profile.email} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2>Sitemap</h2>
            <ul>
              {sections.map(([id, label]) => (
                <li key={id}>
                  <Link to={{ pathname: '/', hash: `#${id}` }}>{label}</Link>
                </li>
              ))}
              <li>
                <Link to="/resume">Resume</Link>
              </li>
            </ul>
          </nav>

          <div className="footer__col">
            <h2>Elsewhere</h2>
            <ul>
              {socialLinks.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <button
            className="icon-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
