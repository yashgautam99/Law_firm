import { motion } from 'framer-motion'
import { FiMail, FiPhoneCall, FiArrowRight } from 'react-icons/fi'

export default function CtaBar() {
  return (
    <section className="relative overflow-hidden py-px">
      <div className="relative py-12 lg:py-14" style={{ background: 'linear-gradient(135deg, #a8884a 0%, #c9a96e 50%, #e0c88a 100%)' }}>
        <div className="absolute inset-0 bg-noise opacity-[0.04]" />
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[600px] h-full" style={{ background: 'radial-gradient(ellipse, rgba(255,255,255,0.1) 0%, transparent 70%)' }} />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 lg:gap-10">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
              <h3 className="text-[22px] lg:text-[26px] font-display font-bold text-[--color-bg] mb-1.5">Need Immediate Legal Assistance?</h3>
              <p className="text-[13px] text-[--color-bg]/80 font-body">Schedule a confidential consultation with our expert advocates today.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: true }} className="flex items-center gap-3 shrink-0">
              <a href="mailto:manyog.legal.info@gmail.com?subject=Legal%20Assistance%20Inquiry" className="inline-flex items-center gap-2 text-[13px] font-semibold bg-[--color-bg] text-[--color-accent-light] px-6 py-3 rounded-full hover:bg-[--color-bg-alt] transition-all duration-300 border border-white/20 hover:border-white/40 shadow-md font-alt">
                <FiMail className="text-base" /> Email Us
              </a>
              <a href="tel:+919205273065" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[--color-bg] bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300 shadow-lg group border border-white/10 font-alt">
                <FiPhoneCall className="text-base" /> Call Now <FiArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
