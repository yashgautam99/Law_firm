import { motion } from 'framer-motion'
import { FiMail, FiPhoneCall, FiArrowRight } from 'react-icons/fi'

export default function CtaBar() {
  return (
    <section className="relative overflow-hidden py-px">
      {/* Gold gradient bar */}
      <div
        className="relative py-10 lg:py-12"
        style={{
          background: 'linear-gradient(135deg, #f95d9b 0%, #39a0ca 100%)',
        }}
      >
        {/* Overlay pattern */}
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        {/* Glow center */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[600px] h-full"
          style={{ background: 'radial-gradient(ellipse, rgba(249,93,155,0.15) 0%, transparent 70%)' }} />
        {/* Border lines */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/50 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="text-[20px] lg:text-[24px] font-display font-bold text-[#f0effa] mb-1.5">
                Need Immediate Legal Assistance?
              </h3>
              <p className="text-[13px] text-[#f0effa]/80 font-body">
                Schedule a confidential consultation with our expert advocates today.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 shrink-0"
            >
              <a
                href="mailto:manyog.legal.info@gmail.com?subject=Legal%20Assistance%20Inquiry"
                className="inline-flex items-center gap-2 text-[13px] font-semibold bg-[--color-void] text-[--color-gold] px-6 py-3 rounded-full hover:bg-[--color-charcoal] transition-all duration-300 border border-[--color-gold]/30 hover:border-[--color-gold]/60 shadow-md"
              >
                <FiMail className="text-base" />
                Email Us
              </a>
              <a
                href="tel:+919205273065"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[--color-void] bg-[--color-gold-light] px-6 py-3 rounded-full hover:bg-[--color-gold-bright] transition-all duration-300 shadow-lg group"
              >
                <FiPhoneCall className="text-base" />
                Call Now
                <FiArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
