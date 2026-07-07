import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Footer from './components/Footer'
import Nav from './components/Nav'

export default function App() {
  return (
    <div style={{ background: 'var(--background)', minHeight: '100vh' }}>
      <Nav />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Footer />
    </div>
  )
}
