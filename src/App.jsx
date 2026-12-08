import Starfield from './components/Starfield.jsx'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Constellation from './components/Constellation.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import { useReveal } from './hooks/useReveal.js'
import data from './data/projects.json'

export default function App() {
  useReveal()
  const featured = data.projects.filter((p) => p.featured).slice(0, 3)
  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Starfield />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Constellation projects={featured} />
        <Projects projects={data.projects} />
        <Contact />
      </main>
    </>
  )
}
