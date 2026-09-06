import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import TechContribution from './components/TechContribution'
import TechStack from './components/TechStack'
import EngineeringVisual from './components/EngineeringVisual'
import Production from './components/Production'
import CodeQuality from './components/CodeQuality'
import Academic from './components/Academic'
import CertificationsEducation from './components/CertificationsEducation'
import LanguagesInternships from './components/LanguagesInternships'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <TechContribution />
        <TechStack />
        <EngineeringVisual />
        <Production />
        <CodeQuality />
        <Academic />
        <CertificationsEducation />
        <LanguagesInternships />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
