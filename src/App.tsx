import './index.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 36,
      easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      anchorPlacement: 'top-bottom',
    })

    const refreshAos = () => AOS.refreshHard()
    const timeoutId = window.setTimeout(refreshAos, 150)
    window.addEventListener('load', refreshAos)

    return () => {
      window.clearTimeout(timeoutId)
      window.removeEventListener('load', refreshAos)
    }
  }, [])

  return (
    <div className="relative min-h-screen">
      <div className="ambient-1" />
      <div className="ambient-2" />

      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <About />
          <Projects />
          <TechStack />
        </main>
      </div>
    </div>
  )
}

export default App
