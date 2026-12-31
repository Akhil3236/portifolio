import { BatteryCharging, Gamepad2, Glasses, Keyboard, Laptop, Monitor, Mouse, Speaker, Sticker } from 'lucide-react'
import { setup } from '../data/content'
import SectionHeading from './SectionHeading.jsx'

const icons = {
  monitor: Monitor,
  laptop: Laptop,
  keyboard: Keyboard,
  mouse: Mouse,
  gamepad: Gamepad2,
  speaker: Speaker,
  charging: BatteryCharging,
  glasses: Glasses,
  mat: Sticker,
}

export default function Setup() {
  return (
    <section className="section" id="setup">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Setup"
          title="What’s on my desk."
          intro="The gear from the illustration up top, where the work actually happens."
        />
        <ul className="setup">
          {setup.map(({ id, name, note, icon }) => {
            const Icon = icons[icon] ?? Monitor
            return (
              <li key={id} className="card setup__item" data-reveal>
                <span className="setup__icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>{name}</h3>
                  <p>{note}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
