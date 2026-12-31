import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SiGithub, SiLeetcode } from 'react-icons/si'
import { profile } from '../data/content'
import SectionHeading from './SectionHeading.jsx'

function Embed({ src, alt, address, width, height }) {
  const [state, setState] = useState('loading')
  return (
    <div className="browser">
      <div className="browser__bar" aria-hidden="true">
        <span /><span /><span />
        <em>{address}</em>
      </div>
      <div className={`browser__body is-${state}`} style={{ aspectRatio: `${width} / ${height}` }}>
        {state !== 'error' ? (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setState('ready')}
            onError={() => setState('error')}
          />
        ) : (
          <p className="muted">Couldn't load this right now.</p>
        )}
      </div>
    </div>
  )
}

export default function Activity() {
  return (
    <section className="section" id="activity">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Activity"
          title="Consistency, tracked."
          intro="Daily problem solving on LeetCode and what I've been pushing to GitHub."
        />
        <div className="activity">
          <div className="card activity__item" data-reveal>
            <Embed
              src="https://leetcard.jacoblin.cool/akhiltuluri?theme=dark&font=Inter&ext=heatmap"
              alt="LeetCode stats and submission heatmap for akhiltuluri"
              address="leetcode.com/akhiltuluri"
              width={500}
              height={320}
            />
            <a href={profile.socials.leetcode} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
              <SiLeetcode aria-hidden="true" /> LeetCode profile <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="card activity__item" data-reveal>
            <Embed
              src="https://github-readme-activity-graph.vercel.app/graph?username=akhil3236&theme=github-compact&bg_color=00000000&hide_border=true&color=ff5a52&line=ff5a52&point=ffffff&area=true&area_color=ff5a52"
              alt="GitHub contribution activity graph for Akhil3236"
              address="github.com/Akhil3236"
              width={1200}
              height={420}
            />
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
              <SiGithub aria-hidden="true" /> GitHub profile <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
