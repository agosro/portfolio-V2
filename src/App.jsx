import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { TechStack } from './components/sections/TechStack'
import { Projects } from './components/sections/Projects'
import { QAWork } from './components/sections/QAWork'
import { Contact } from './components/sections/Contact'
import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    const elements = Array.from(document.querySelectorAll('[data-reveal]'))

    if (prefersReduced || elements.length === 0) {
      elements.forEach(el => el.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -10% 0px',
      }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-snow text-ink ambient-bg">
      <Navbar />
      <main>
        <div className="bg-mesh">
          <Hero />
        </div>
        <div>
          <About />
        </div>
        <div className="section-alt-blue">
          <TechStack />
        </div>
        <div>
          <Projects />
        </div>
        <div className="section-alt-blue">
          <QAWork />
        </div>
        <div>
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}