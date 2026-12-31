import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SiGithub, SiLeetcode } from 'react-icons/si'
import { profile } from '../data/content'
import { useTheme } from '../lib/theme'
import SectionHeading from './SectionHeading.jsx'

function ActivityCard({ Icon, title, handle, href, src, alt, width, height }) {
  const [state, setState] = useState('loading')
  return (
    <article className="card activity__item" data-reveal>
      <header className="activity__head">
        <span className="activity__icon">
          <Icon aria-hidden="true" />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{handle}</p>
        </div>
        <a href={href} target="_blank" rel="noopener noreferrer" className="link activity__link">
          View profile <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </header>
      <div className={`activity__embed is-${state}`} style={{ aspectRatio: `${width} / ${height}` }}>
        {state !== 'error' ? (
          <img
            key={src}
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
          <p className="muted">Couldn’t load this right now.</p>
        )}
      </div>
    </article>
  )
}

const embedColors = {
  dark: { leetcode: 'dark', axis: '9b9ba8', line: '34d399', point: 'ffffff' },
  light: { leetcode: 'light', axis: '5b6862', line: '059669', point: '0e1512' },
}

export default function Activity() {
  const c = embedColors[useTheme()]
  return (
    <section className="section" id="activity">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Activity"
          title="Consistency, tracked."
          intro="Daily problem solving on LeetCode and what I’ve been pushing to GitHub."
        />
        <div className="activity">
          <ActivityCard
            Icon={SiLeetcode}
            title="LeetCode"
            handle="@akhiltuluri"
            href={profile.socials.leetcode}
            src={`https://leetcard.jacoblin.cool/akhiltuluri?theme=${c.leetcode}&font=Inter&ext=heatmap`}
            alt="LeetCode stats and submission heatmap for akhiltuluri"
            width={500}
            height={320}
          />
          <ActivityCard
            Icon={SiGithub}
            title="GitHub"
            handle="@Akhil3236"
            href={profile.socials.github}
            src={`https://github-readme-activity-graph.vercel.app/graph?username=akhil3236&theme=github-compact&bg_color=00000000&hide_border=true&hide_title=true&color=${c.axis}&line=${c.line}&point=${c.point}&area=true&area_color=${c.line}`}
            alt="GitHub contribution activity graph for Akhil3236"
            width={1200}
            height={420}
          />
        </div>
      </div>
    </section>
  )
}
