import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiPhoneCall, FiArrowUpRight } from 'react-icons/fi'
import logo from '../assets/logo.png'

const navLinks = [
  { name: 'Home',        href: '#home' },
  { name: 'Practice',    href: '#practice' },
  { name: 'Philosophy',  href: '#philosophy' },
  { name: 'Gallery',     href: '#gallery' },
  { name: 'Testimonials',href: '#testimonials' },
  { name: 'Contact',     href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollPct, setScrollPct]   = useState(0)
  const [active, setActive]         = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[60] rounded-full"
        style={{
          width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #fa7db0, #f95d9b, #39a0ca)',
          transition: 'width 80ms linear',
        }}
      />

      <nav className="fixed top-0 inset-x-0 z-50">
        {/* Glass overlay — fades in/out, no layout shift */}
        <div
          className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
          style={{
            opacity: scrolled ? 1 : 0,
            background: 'rgba(22, 23, 72, 0.8)',
            backdropFilter: 'blur(24px) saturate(1.5)',
            WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
            borderBottom: '1px solid rgba(249, 93, 155, 0.08)',
            boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none',
          }}
        />
        <div className={`relative max-w-7xl mx-auto px-6 lg:px-8 transition-[padding] duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}>
          <div className="flex items-center justify-between">

            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group" aria-label="ManYog Legal Home">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-[--color-gold] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-500" />
                <img
                  src={logo}
                  alt="ManYog Legal"
                  className="relative h-10 w-10 rounded-xl object-cover ring-1 ring-[--color-gold]/30 group-hover:ring-[--color-gold]/60 transition-all duration-500"
                />
              </div>
              <div className="hidden sm:block">
                <p className="text-[15px] font-display font-bold tracking-tight text-[--color-ice] leading-none">
                  ManYog <span className="text-gold-gradient">Legal</span>
                </p>
                <p className="text-[9px] uppercase tracking-[0.22em] text-[--color-muted] mt-0.5 font-body">
                  Chamber of Advocacy
                </p>
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-4 py-2 text-[13px] font-medium text-[--color-steel] hover:text-[--color-ice] transition-colors duration-300 rounded-lg hover:bg-[#f95d9b]/[0.04] group"
                >
                  {link.name}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[--color-gold] group-hover:w-4 transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+919205273065"
                className="flex items-center gap-2 text-[12px] font-medium text-[--color-steel] hover:text-[--color-gold] transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-[#f95d9b]/[0.04]"
              >
                <FiPhoneCall className="text-[--color-gold]" />
                +91 92052 73065
              </a>
              <a
                href="#booking"
                className="btn-gold text-[12px] !py-2.5 !px-5"
              >
                Book Consultation
                <FiArrowUpRight className="text-xs" />
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[--color-ice] rounded-xl hover:bg-[#f95d9b]/[0.06] transition-colors border border-[#f95d9b]/[0.08]"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-[--color-void]/90 backdrop-blur-lg lg:hidden"
              onClick={() => setMobileOpen(false)}
            >
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 28, stiffness: 180 }}
                className="absolute right-0 top-0 h-full w-[300px] bg-[--color-onyx] border-l border-[#f95d9b]/[0.08] shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Drawer header */}
                <div className="p-6 border-b border-[#f95d9b]/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={logo} alt="ManYog Legal" className="h-8 w-8 rounded-lg object-cover ring-1 ring-[--color-gold]/30" />
                    <span className="text-sm font-display font-bold text-[--color-ice]">ManYog Legal</span>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="w-8 h-8 flex items-center justify-center text-[--color-steel] hover:text-[--color-ice] rounded-lg hover:bg-[#f95d9b]/[0.05]"
                  >
                    <FiX />
                  </button>
                </div>

                <div className="flex flex-col px-4 pt-4 gap-1">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 text-[15px] font-medium text-[--color-steel] hover:text-[--color-gold] hover:bg-[#f95d9b]/[0.03] transition-all py-3 px-3 rounded-xl"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[--color-gold]/40" />
                      {link.name}
                    </motion.a>
                  ))}
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6 border-t border-[#f95d9b]/[0.06] space-y-3">
                  <a
                    href="tel:+919205273065"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 text-sm font-medium text-[--color-ice] w-full py-3 rounded-xl border border-[#f95d9b]/[0.12] hover:border-[--color-gold]/30 transition-all"
                  >
                    <FiPhoneCall className="text-[--color-gold]" />
                    +91 92052 73065
                  </a>
                  <a
                    href="#booking"
                    onClick={() => setMobileOpen(false)}
                    className="btn-gold w-full"
                  >
                    Book Consultation
                    <FiArrowUpRight className="text-xs" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}
