import { useState, useEffect } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TheChamber from './components/TheChamber'
import PracticeAreas from './components/PracticeAreas'
import Philosophy from './components/Philosophy'
import WhyChooseUs from './components/WhyChooseUs'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import GetInTouch from './components/GetInTouch'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="btn-primary w-11 h-11 !rounded-full flex items-center justify-center shadow-xl"
      style={{ position: 'fixed', bottom: '24px', right: '24px', padding: 0, zIndex: 9999 }}
      aria-label="Scroll to top"
    >
      <FiArrowUp className="text-base" />
    </button>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[--color-bg]">
      {/* Site-wide floating decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[8%] w-72 h-72 rounded-full animate-float-slow" style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.025), transparent 60%)' }} />
        <div className="absolute top-[55%] right-[10%] w-56 h-56 rounded-full animate-float-delayed" style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.02), transparent 60%)' }} />
        <div className="absolute bottom-[20%] left-[30%] w-64 h-64 rounded-full animate-float" style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.02), transparent 60%)' }} />
        <div className="absolute top-[35%] left-[50%] w-40 h-40 animate-spin-slow pointer-events-none opacity-[0.02]">
          <svg viewBox="0 0 400 400" fill="none" width="100%" height="100%">
            <circle cx="200" cy="200" r="180" stroke="#c9a96e" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="140" stroke="#2dd4bf" strokeWidth="0.3" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="100" stroke="#a78bfa" strokeWidth="0.2" />
          </svg>
        </div>
        <div className="absolute top-[70%] right-[25%] w-28 h-28 animate-spin-slower pointer-events-none opacity-[0.02]">
          <svg viewBox="0 0 100 100" fill="none" width="100%" height="100%">
            <rect x="10" y="10" width="80" height="80" rx="8" stroke="#fbbf24" strokeWidth="0.8" />
            <rect x="20" y="20" width="60" height="60" rx="4" stroke="#fb7185" strokeWidth="0.4" />
          </svg>
        </div>
      </div>

      <Navbar />
      <Hero />
      <TheChamber />
      <PracticeAreas />
      <Philosophy />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <GetInTouch />
      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </div>
  )
}

export default App
