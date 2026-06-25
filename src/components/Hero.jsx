import { motion } from 'framer-motion'
import {
  FiArrowRight, FiPhoneCall, FiShield, FiLock, FiZap, FiBookOpen,
  FiStar
} from 'react-icons/fi'

const badges = [
  { icon: FiShield,   label: 'Ethical Practice' },
  { icon: FiLock,     label: 'Confidential' },
  { icon: FiZap,      label: '24hr Response' },
  { icon: FiBookOpen, label: 'Expert Knowledge' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[--color-void]"
    >
      {/* ── Atmospheric background ── */}
      <div className="absolute inset-0">
        {/* Main radial glow */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(249,93,155,0.055) 0%, transparent 65%)' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(249,93,155,0.03) 0%, transparent 65%)' }} />
        {/* Dot grid */}
        <div className="absolute inset-0 bg-dot-pattern opacity-40" />
        {/* Horizontal lines */}
        <div className="absolute inset-0 bg-line-pattern opacity-60" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[--color-void] to-transparent" />
      </div>

      {/* ── Floating orbs ── */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 opacity-[0.04] animate-spin-slow pointer-events-none">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="200" r="180" stroke="url(#grad1)" strokeWidth="1" strokeDasharray="8 12" />
          <circle cx="200" cy="200" r="140" stroke="url(#grad1)" strokeWidth="0.5" strokeDasharray="4 8" />
          <defs>
            <linearGradient id="grad1" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f95d9b" />
              <stop offset="1" stopColor="#fc9dc5" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-12 xl:gap-20 items-center">

          {/* ── LEFT COLUMN ── */}
          <div>
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-7"
            >
              <div className="section-label">Chamber of Advocacy</div>
              <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-[--color-gold]/40 to-transparent" />
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-8"
            >
              <span className="block text-[14px] font-body font-medium tracking-[0.25em] text-[--color-muted] uppercase mb-3">
                Excellence · Integrity · Justice
              </span>
              <h1 className="font-display leading-[1.08] tracking-tight">
                <span className="block text-[48px] sm:text-[64px] lg:text-[76px] font-black text-[--color-white]">
                  ManYog
                </span>
                <span className="block text-[48px] sm:text-[64px] lg:text-[76px] font-black text-gold-gradient -mt-2">
                  Legal Avenue
                </span>
              </h1>
              <p className="mt-5 text-[--color-steel] font-body text-[15px] lg:text-[17px] leading-[1.75] max-w-[560px]">
                A modern, client-focused legal practice delivering strategic, ethical and results-driven advocacy across a comprehensive range of legal disciplines in India.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <a href="#booking" className="btn-gold group">
                Schedule Consultation
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="tel:+919205273065" className="btn-outline group">
                <FiPhoneCall className="text-[--color-gold]" />
                Call Now
              </a>
            </motion.div>

          </div>

          {/* ── RIGHT COLUMN ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="hidden lg:flex flex-col gap-4"
          >
            {/* Main card */}
            <div className="glass-card rounded-3xl p-7 relative overflow-hidden">
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full"
                style={{ background: 'radial-gradient(circle at top right, rgba(249,93,155,0.08), transparent 70%)' }} />

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[--color-gold]/15 border border-[--color-gold]/20 flex items-center justify-center">
                  <FiStar className="text-[--color-gold] text-lg" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[--color-ice]">Trusted Legal Expertise</p>
                  <p className="text-[11px] text-[--color-muted]">Since 2010 · Ghaziabad, UP</p>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <FiStar key={i} className="text-[--color-gold] text-xs fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-[--color-steel] text-sm leading-relaxed mb-6 font-serif italic">
                "At ManYog Legal Avenue, we believe every individual deserves equal access to justice — handled with precision, empathy, and unwavering integrity."
              </p>

              <div className="grid grid-cols-2 gap-3">
                {badges.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#f95d9b]/[0.03] border border-[#f95d9b]/[0.08] hover:border-[--color-gold]/20 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[--color-gold]/10 flex items-center justify-center shrink-0">
                      <Icon className="text-[--color-gold] text-xs" />
                    </div>
                    <span className="text-[12px] font-medium text-[--color-silver]">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[--color-muted]">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[--color-gold]/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
