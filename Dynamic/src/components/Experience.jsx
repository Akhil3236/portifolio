import { BookOpen, Briefcase, GraduationCap } from 'lucide-react'
import { coursework, education, experience } from '../data/content'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <SectionHeading index="02" eyebrow="Experience" title="Where I've worked and studied." />

        <div className="exp">
          <div>
            <h3 className="sub-heading">
              <Briefcase size={18} aria-hidden="true" /> Work
            </h3>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.company} className="timeline__item" data-reveal>
                  <div className="card job">
                    <div className="job__head">
                      <div>
                        <h4>{job.role}</h4>
                        <p className="job__company">
                          {job.company}
                          {job.location && <span className="job__location"> · {job.location}</span>}
                        </p>
                      </div>
                      <span className="job__period">{job.period}</span>
                    </div>
                    <ul className="job__points">
                      {job.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                    <ul className="tags" aria-label="Tech used">
                      {job.stack.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="sub-heading">
              <GraduationCap size={18} aria-hidden="true" /> Education
            </h3>
            <ul className="edu">
              {education.map((e) => (
                <li key={e.title} className="card edu__item" data-reveal>
                  <span className="job__period">{e.period}</span>
                  <h4>{e.title}</h4>
                  <p className="muted">{e.place}</p>
                </li>
              ))}
            </ul>

            <h3 className="sub-heading sub-heading--spaced">
              <BookOpen size={18} aria-hidden="true" /> Coursework
            </h3>
            <ul className="tags" data-reveal>
              {coursework.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
