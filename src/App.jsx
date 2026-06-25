import { useState, useEffect } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Advocates from './components/Advocates'
import PracticeAreas from './components/PracticeAreas'
import Philosophy from './components/Philosophy'
import WhyChooseUs from './components/WhyChooseUs'
import MissionVision from './components/MissionVision'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Contact from './components/Contact'
import Footer from './components/Footer'

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  if (!visible) return null

  return (
    <button
      onClick={scrollToTop}
      className="btn-gold w-12 h-12 rounded-full flex items-center justify-center shadow-xl shadow-black/30"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        padding: 0,
        zIndex: 9999,
      }}
      aria-label="Back to top"
    >
      <FiArrowUp className="text-base" />
    </button>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[--color-void]">
      <Navbar />
      <Hero />
      <Advocates />
      <PracticeAreas />
      <Philosophy />
      <WhyChooseUs />
      <MissionVision />
      <Gallery />
      <Testimonials />
      <Booking />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
