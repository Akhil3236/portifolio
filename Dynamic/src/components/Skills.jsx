import { Layout, Server, Wrench, Code2 } from 'lucide-react'
import {
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiTailwindcss, SiVite, SiRedux,
  SiNextdotjs, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiStripe, SiSocketdotio, SiGit,
  SiGithub, SiPostman, SiVercel, SiNetlify, SiAmazonwebservices, SiOpenjdk, SiPython,
  SiCplusplus, SiLinux,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import SectionHeading from './SectionHeading.jsx'

const groups = [
  {
    title: 'Frontend',
    Icon: Layout,
    items: [
      ['React', SiReact], ['Next.js', SiNextdotjs], ['JavaScript', SiJavascript],
      ['TypeScript', SiTypescript], ['HTML5', SiHtml5], ['CSS3', SiCss3],
      ['Tailwind', SiTailwindcss], ['Redux', SiRedux], ['Vite', SiVite],
    ],
  },
  {
    title: 'Backend',
    Icon: Server,
    items: [
      ['Node.js', SiNodedotjs], ['Express', SiExpress], ['MongoDB', SiMongodb],
      ['MySQL', SiMysql], ['Stripe', SiStripe], ['Socket.io', SiSocketdotio],
    ],
  },
  {
    title: 'Tools and Cloud',
    Icon: Wrench,
    items: [
      ['Git', SiGit], ['GitHub', SiGithub], ['Postman', SiPostman], ['VS Code', VscVscode],
      ['AWS', SiAmazonwebservices], ['Vercel', SiVercel], ['Netlify', SiNetlify],
    ],
  },
  {
    title: 'Languages',
    Icon: Code2,
    items: [['Java', SiOpenjdk], ['Python', SiPython], ['C++', SiCplusplus], ['Linux', SiLinux]],
  },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading index="04" eyebrow="Skills" title="Tools I reach for." />
        <div className="skills">
          {groups.map(({ title, Icon, items }) => (
            <div key={title} className="card skill-group" data-reveal>
              <h3>
                <span className="skill-group__icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                {title}
              </h3>
              <ul className="chips">
                {items.map(([name, ItemIcon]) => (
                  <li key={name}>
                    <ItemIcon aria-hidden="true" /> {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
