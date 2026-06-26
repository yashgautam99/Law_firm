import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi'
import Logo from './Logo'
import Magnetic from './Magnetic'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Chamber', href: '#chamber' },
  { name: 'Practice', href: '#practice' },
  { name: 'Philosophy', href: '#philosophy' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Connect', href: '#connect' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div
        className="fixed top-0 inset-x-0 z-50 h-[1px] transition-opacity duration-500"
        style={{
          opacity: scrolled ? 1 : 0,
          background: 'linear-gradient(90deg, transparent, var(--color-accent), var(--color-teal), var(--color-purple), transparent)',
        }}
      />

      <nav className="fixed top-6 lg:top-8 inset-x-0 z-50 flex justify-center px-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`flex items-center justify-between w-full max-w-5xl px-5 lg:px-6 transition-all duration-500 ${scrolled ? 'py-2.5 bg-[--color-bg]/80 backdrop-blur-2xl shadow-2xl shadow-black/40' : 'py-3 bg-transparent'} rounded-2xl border ${scrolled ? 'border-[--color-border]' : 'border-transparent'}`}
        >
          <a href="#home" className="flex items-center gap-2.5 group">
            <Logo size="sm" />
          </a>

          <div className="hidden lg:flex items-center gap-0.5">
            {links.map((link) => (
              <a key={link.name} href={link.href} className="px-3.5 py-1.5 text-[12px] font-medium text-[--color-text-muted] hover:text-[--color-accent] transition-colors rounded-lg hover:bg-[--color-accent-muted] font-alt">
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.2}>
              <a href="#connect" className="hidden lg:inline-flex btn-primary text-[11px] !py-2 !px-5 whitespace-nowrap">
                Book Consult <FiArrowUpRight className="text-[10px]" />
              </a>
            </Magnetic>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden w-9 h-9 flex items-center justify-center text-[--color-text] rounded-lg hover:bg-[--color-accent-muted] transition-colors border border-[--color-border]">
              {mobileOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
            </button>
          </div>
        </motion.div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-[--color-bg]/98 backdrop-blur-2xl flex flex-col items-center justify-center px-6" onClick={() => setMobileOpen(false)}>
            <div className="flex flex-col items-center gap-3 w-full max-w-xs">
              {links.map((link, i) => (
                <motion.a key={link.name} href={link.href} onClick={() => setMobileOpen(false)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="w-full text-center text-[26px] sm:text-[32px] font-display font-bold text-[--color-text-muted] hover:text-[--color-teal] transition-colors py-3 rounded-xl hover:bg-[--color-accent-muted]">
                  {link.name}
                </motion.a>
              ))}
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="absolute bottom-12 sm:bottom-16 left-6 right-6 flex justify-center">
              <a href="#connect" onClick={() => setMobileOpen(false)} className="btn-primary text-sm w-full max-w-xs justify-center whitespace-nowrap">Book Consultation <FiArrowUpRight /></a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
