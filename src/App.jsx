import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Achievements from './components/Achievements.jsx'
import EducationAwards from './components/EducationAwards.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Experience />
        <Skills />
        <Achievements />
        <EducationAwards />
      </main>
      <Footer />
    </>
  )
}
