import { ArrowUpRight } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { profile, projects } from '../data/content'
import SectionHeading from './SectionHeading.jsx'

// Spotlight that follows the pointer inside a card (CSS vars, no re-render).
function onPointerMove(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function ProjectCard({ p, featured }) {
  return (
    <article className={`project card ${featured ? 'project--featured' : ''}`} onPointerMove={onPointerMove} data-reveal>
      <a
        className="project__media"
        href={p.live || p.code}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img src={p.image} alt="" width="1400" height="760" loading="lazy" decoding="async" />
      </a>
      <div className="project__body">
        <p className="project__kind">{p.kind}</p>
        <h3>{p.title}</h3>
        <p className="project__desc">{p.description}</p>
        <ul className="tags" aria-label="Tech used">
          {p.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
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
      </div>
    </article>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Selected work."
          intro="Client products I built backends for, plus things I designed and shipped on my own."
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

        <p className="projects-more" data-reveal>
          More on{' '}
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  )
}
