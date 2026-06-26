import { motion } from 'framer-motion'
import { FiArrowRight, FiPhoneCall } from 'react-icons/fi'
import Magnetic from './Magnetic'
import SplitText from './SplitText'


export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col bg-[--color-bg] overflow-hidden">
      <div className="absolute inset-0 bg-fluid" />

      {/* Floating decorative orbs */}
      <div className="absolute top-[15%] right-[10%] w-80 h-80 rounded-full animate-float-slow pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.03), transparent 60%)' }} />
      <div className="absolute bottom-[25%] left-[5%] w-96 h-96 rounded-full animate-float-delayed pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.02), transparent 60%)' }} />
      <div className="absolute top-[35%] left-[38%] w-56 h-56 animate-spin-slower pointer-events-none opacity-[0.02]">
        <svg viewBox="0 0 400 400" fill="none" width="100%" height="100%">
          <circle cx="200" cy="200" r="180" stroke="#c9a96e" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="140" stroke="#2dd4bf" strokeWidth="0.3" strokeDasharray="4 8" />
          <circle cx="200" cy="200" r="100" stroke="#a78bfa" strokeWidth="0.2" />
        </svg>
      </div>
      <div className="absolute top-[65%] right-[15%] w-36 h-36 animate-float pointer-events-none opacity-[0.015]">
        <svg viewBox="0 0 100 100" fill="none" width="100%" height="100%">
          <rect x="10" y="10" width="80" height="80" rx="8" stroke="#fbbf24" strokeWidth="1" />
          <rect x="20" y="20" width="60" height="60" rx="4" stroke="#fb7185" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[--color-bg] to-transparent pointer-events-none" />

      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl text-center sm:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4 mb-6 sm:mb-6">
              <span className="section-number !text-[11px] sm:!text-[10px] lg:!text-[12px]">EST. 2010</span>
              <div className="gold-line" />
              <span className="text-[12px] sm:text-[11px] lg:text-[12px] text-[--color-text-dim] font-alt tracking-wider">Chamber of Advocacy</span>
            </motion.div>

            <h1 className="huge-text text-[--color-text]">
              Justice is Our Foundation
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-5 sm:mt-6 text-[16px] sm:text-[15px] lg:text-[17px] text-[--color-text-muted] leading-[1.7] sm:leading-[1.8] max-w-[480px] mx-auto sm:mx-0"
            >
              The ManYog Legal Avenue — strategic, ethical advocacy across criminal, family, constitutional, and civil law.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 mt-7 sm:mt-8"
            >
              <a href="#connect" className="btn-primary group text-[14px] sm:text-[13px] lg:text-[14px] !py-4 sm:!py-4 !px-7 sm:!px-9">
                Book Consultation <FiArrowRight className="transition-transform group-hover:translate-x-1 text-sm sm:text-base" />
              </a>
              <a href="tel:+919205273065" className="btn-outline group text-[14px] sm:text-[13px] lg:text-[14px] !py-4 sm:!py-4 !px-7 sm:!px-8">
                <FiPhoneCall className="text-[--color-accent] text-sm" /> Call Now
              </a>
            </motion.div>
          </div>
        </div>
      </div>

    </section>
  )
}
