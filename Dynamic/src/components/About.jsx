import { Award } from 'lucide-react'
import avatar from '../assets/profile.webp'
import { about, profile } from '../data/content'
import SectionHeading from './SectionHeading.jsx'
import Counter from './Counter.jsx'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading index="01" eyebrow="About" title="A developer who likes the hard parts." />

        <div className="about">
          <div className="about__card card" data-reveal>
            <div className="about__avatar">
              <img src={avatar} alt={`Illustrated portrait of ${profile.name}`} width="240" height="240" loading="lazy" decoding="async" />
            </div>
            <h3>{profile.name}</h3>
            <p className="muted">{profile.role}</p>
            <p className="about__certs-label">{about.highlightsLabel}</p>
            <ul className="about__certs" aria-label={about.highlightsLabel}>
              {about.highlights.map((c) => (
                <li key={c}>
                  <Award size={14} aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="about__body">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="lead" data-reveal>
                {p}
              </p>
            ))}
            <dl className="stats" data-reveal>
              {about.stats.map((s) => (
                <div key={s.label} className="stat card">
                  <dt>{s.label}</dt>
                  <dd className="grad">
                    <Counter value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
