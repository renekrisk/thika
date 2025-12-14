import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Courses from './components/Courses'
import Certification from './components/Certification'
import HowItWorks from './components/HowItWorks'
import Registration from './components/Registration'
import Footer from './components/Footer'
import { Gallery4 } from './components/blocks/gallery4'
import { TechMarquee } from './components/blocks/tech-marquee'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Courses />
        <Certification />
        <HowItWorks />

        <Gallery4 />
        <Registration />
      </main>
      <Footer />
    </div>
  )
}

export default App
