import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { WhatIDo } from './components/sections/WhatIDo'
import { TechStack } from './components/sections/TechStack'
import { Projects } from './components/sections/Projects'
import { Process } from './components/sections/Process'
import { QAWork } from './components/sections/QAWork'
import { Contact } from './components/sections/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="wrap">
        <Hero />
        <About />
        <WhatIDo />
        <TechStack />
        <Projects />
        <Process />
        <QAWork />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
