import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Experience from '../components/Experience.jsx'
import Projects from '../components/Projects.jsx'
import Skills from '../components/Skills.jsx'
import Activity from '../components/Activity.jsx'
import Setup from '../components/Setup.jsx'
import Contact from '../components/Contact.jsx'
import { useReveal } from '../lib/hooks'

export default function Home() {
  useReveal()
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Setup />
      <Activity />
      <Contact />
    </>
  )
}
