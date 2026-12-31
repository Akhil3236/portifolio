import {
  Code2, Server, Database, Cloud, Plug, Layout, Network, Radio, ListOrdered, CreditCard,
  Receipt, ShoppingCart, Mail, Table2,
} from 'lucide-react'
import {
  SiJavascript, SiTypescript, SiOpenjdk, SiPhp, SiNodedotjs, SiExpress, SiNextdotjs,
  SiSocketdotio, SiPostgresql, SiMongodb, SiMysql, SiRedis, SiAmazonwebservices, SiDocker,
  SiRailway, SiRender, SiLinux, SiGit, SiStripe, SiWordpress, SiKong, SiReact, SiThreedotjs,
  SiTailwindcss, SiJest, SiPostman,
} from 'react-icons/si'
import SectionHeading from './SectionHeading.jsx'

// Grouped exactly as on the resume. Items without a brand logo use a generic icon.
const groups = [
  {
    title: 'Languages',
    Icon: Code2,
    items: [
      ['JavaScript', SiJavascript], ['TypeScript', SiTypescript], ['Java', SiOpenjdk],
      ['PHP', SiPhp], ['SQL', Table2],
    ],
  },
  {
    title: 'Backend',
    Icon: Server,
    items: [
      ['Node.js', SiNodedotjs], ['Express.js', SiExpress], ['Next.js', SiNextdotjs],
      ['REST APIs', Network], ['WebSockets', Radio], ['Socket.IO', SiSocketdotio],
      ['BullMQ', ListOrdered],
    ],
  },
  {
    title: 'Databases',
    Icon: Database,
    items: [['PostgreSQL', SiPostgresql], ['MongoDB', SiMongodb], ['MySQL', SiMysql], ['Redis', SiRedis]],
  },
  {
    title: 'Cloud and DevOps',
    Icon: Cloud,
    items: [
      ['AWS (EC2, Lambda, SQS)', SiAmazonwebservices], ['Docker', SiDocker],
      ['Railway', SiRailway], ['Render', SiRender], ['Linux', SiLinux], ['Git', SiGit],
    ],
  },
  {
    title: 'Integrations',
    Icon: Plug,
    items: [
      ['Stripe', SiStripe], ['Mollie', CreditCard], ['Exact Online', Receipt],
      ['WordPress', SiWordpress], ['FluentCart', ShoppingCart], ['ActiveCampaign', Mail], ['Kong', SiKong],
    ],
  },
  {
    title: 'Frontend and Testing',
    Icon: Layout,
    items: [
      ['React', SiReact], ['Three.js', SiThreedotjs], ['Tailwind CSS', SiTailwindcss],
      ['Jest', SiJest], ['Postman', SiPostman],
    ],
  },
]

export default function Skills() {
  return (
    <section className="section section--alt" id="skills">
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
