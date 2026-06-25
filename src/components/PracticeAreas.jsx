import { motion } from 'framer-motion'
import { FiCheck, FiArrowRight } from 'react-icons/fi'
import { FaGavel, FaHandshake, FaLandmark, FaShieldHalved, FaScaleBalanced, FaFileSignature } from 'react-icons/fa6'

const areas = [
  {
    title: 'Criminal Defence & Bail',
    tagline: 'Fearless advocacy when it matters most',
    services: ['Criminal litigation', 'White-collar crimes', 'Anticipatory bail', 'Regular bail', 'Trial defence'],
    icon: FaGavel,
    accent: '#f95d9b',
  },
  {
    title: 'Family & Matrimonial Law',
    tagline: "Compassionate guidance through life's challenges",
    services: ['Divorce matters', 'Child custody', 'Domestic disputes', 'Matrimonial litigation'],
    icon: FaHandshake,
    accent: '#fa7db0',
  },
  {
    title: 'Constitutional Remedies',
    tagline: 'Protecting your fundamental rights',
    services: ['Constitutional litigation', 'Writ petitions', 'Public law remedies'],
    icon: FaLandmark,
    accent: '#f95d9b',
  },
  {
    title: 'Human Rights Protection',
    tagline: 'Standing for justice and dignity',
    services: ['Rights violations', 'Human rights advocacy', 'Legal protection matters'],
    icon: FaShieldHalved,
    accent: '#fa7db0',
  },
  {
    title: 'Civil Matters',
    tagline: 'Resolving disputes with precision',
    services: ['Civil disputes', 'Recovery matters', 'Injunctions', 'Property litigation'],
    icon: FaScaleBalanced,
    accent: '#f95d9b',
  },
  {
    title: 'Legal Opinions & Advice',
    tagline: 'Clarity when you need it most',
    services: ['Legal consultation', 'Legal documentation', 'Strategic legal advice'],
    icon: FaFileSignature,
    accent: '#fa7db0',
  },
]

export default function PracticeAreas() {
  return (
    <section id="practice" className="py-20 lg:py-28 bg-[--color-void] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/15 to-transparent" />
        <div className="absolute inset-0 bg-dot-pattern opacity-20" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(249,93,155,0.04), transparent 65%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-label mx-auto mb-4">Our Expertise</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            Practice <span className="text-gold-gradient">Areas</span>
          </h2>
          <p className="text-[--color-steel] mt-3 font-body text-[15px] max-w-lg mx-auto">
            Comprehensive legal services covering a wide spectrum of legal disciplines with expertise and dedication.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {areas.map((area, i) => {
            const Icon = area.icon
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                viewport={{ once: true }}
                className="group relative glass-card rounded-2xl p-6 lg:p-7 card-hover overflow-hidden cursor-default"
              >
                {/* Hover bg sweep */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 30% 0%, ${area.accent}09, transparent 60%)` }}
                />
                {/* Top accent line on hover */}
                <div
                  className="absolute top-0 left-6 right-6 h-[1px] opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
                  style={{ background: `linear-gradient(90deg, transparent, ${area.accent}60, transparent)` }}
                />

                {/* Icon */}
                <div className="icon-badge mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-xl" />
                </div>

                {/* Title + tagline */}
                <h3 className="text-[15px] font-display font-bold text-[--color-ice] mb-1 group-hover:text-[--color-gold-light] transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="text-[12px] text-[--color-muted] italic mb-4">{area.tagline}</p>

                {/* Services list */}
                <ul className="space-y-2 mb-4">
                  {area.services.map((service) => (
                    <li key={service} className="flex items-start gap-2.5 text-[13px] text-[--color-steel]">
                      <FiCheck className="text-[--color-gold] text-xs mt-[3px] shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>

                {/* Bottom CTA */}
                <div className="pt-4 border-t border-[#f95d9b]/[0.06]">
                  <a
                    href="#booking"
                    className="block w-full text-center text-[12px] font-semibold px-4 py-2.5 rounded-xl text-white bg-[#f95d9b] hover:bg-[#fa7db0] transition-all duration-300 shadow-lg shadow-[#f95d9b]/25 hover:shadow-[#f95d9b]/40"
                  >
                    Consult Now <FiArrowRight className="inline text-[11px] ml-1" />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
