import { Fragment } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { profile, projects } from '../data/content'
import SectionHeading from './SectionHeading.jsx'

// Spotlight that follows the pointer inside a card (CSS vars, no re-render).
function onPointerMove(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

// For projects without a screenshot: a small architecture diagram.
function Flow({ steps, title }) {
  return (
    <div className="project__media project__media--flow" role="img" aria-label={`${title} architecture: ${steps.map((s) => s.label).join(' to ')}`}>
      {steps.map((s, i) => (
        <Fragment key={s.label}>
          {i > 0 && <ArrowRight className="flow__arrow" size={16} aria-hidden="true" />}
          <div className={`flow__node ${i === Math.floor(steps.length / 2) ? 'flow__node--core' : ''}`}>
            <strong>{s.label}</strong>
            <small>{s.sub}</small>
          </div>
        </Fragment>
      ))}
    </div>
  )
}

function ProjectCard({ p, featured }) {
  const href = p.live || p.code
  // Screenshot framed in a minimal browser window on a tinted panel
  const img = p.image && (
    <span className="shot">
      <span className="shot__bar" aria-hidden="true">
        <i /><i /><i />
      </span>
      <img src={p.image} alt="" width="1400" height="760" loading="lazy" decoding="async" />
    </span>
  )
  return (
    <article className={`project card ${featured ? 'project--featured' : ''}`} onPointerMove={onPointerMove} data-reveal>
      {!p.image ? (
        <Flow steps={p.flow} title={p.title} />
      ) : href ? (
        <a className="project__media" href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          {img}
        </a>
      ) : (
        <div className="project__media">{img}</div>
      )}
      <div className="project__body">
        <p className="project__kind">{p.kind}</p>
        <h3>{p.title}</h3>
        <p className="project__desc">{p.description}</p>
        <ul className="tags" aria-label="Tech used">
          {p.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {(p.live || p.code) && (
        <div className="project__links">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
              Live site <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> for {p.title}</span>
            </a>
          )}
          {p.code && (
            <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
              <SiGithub aria-hidden="true" /> Code
              <span className="sr-only"> for {p.title}</span>
            </a>
          )}
        </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured && !p.minor)
  const minor = projects.filter((p) => p.minor)

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Selected work."
          intro="Production systems I built at work and for clients, plus products I designed and shipped on my own."
        />

        <div className="projects-featured">
          {featured.map((p) => (
            <ProjectCard key={p.title} p={p} featured />
          ))}
        </div>

        <div className="projects-grid">
          {rest.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>

        <div className="projects-more projects-also" data-reveal>
          <span>Also built</span>
          {minor.map((p) => (
            <span key={p.title} className="projects-also__item">
              <strong>{p.title}</strong>
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="link">
                  Live <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
              {p.code && (
                <a href={p.code} target="_blank" rel="noopener noreferrer" className="link">
                  Code <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </span>
          ))}
          <span>and more on</span>
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
