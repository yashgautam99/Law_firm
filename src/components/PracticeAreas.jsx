import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { FaGavel, FaHandshake, FaLandmark, FaShieldHalved, FaScaleBalanced, FaFileSignature } from 'react-icons/fa6'
import TiltCard from './TiltCard'
import Magnetic from './Magnetic'


const areas = [
  { title: 'Criminal Defence & Bail', tagline: 'Fearless advocacy when it matters most', services: ['Criminal litigation', 'White-collar crimes', 'Bail matters', 'Trial defence'], icon: FaGavel, num: '01' },
  { title: 'Family & Matrimonial', tagline: "Compassionate guidance through life's challenges", services: ['Divorce', 'Child custody', 'Domestic disputes', 'Matrimonial litigation'], icon: FaHandshake, num: '02' },
  { title: 'Constitutional Remedies', tagline: 'Protecting your fundamental rights', services: ['Constitutional litigation', 'Writ petitions', 'Public law remedies'], icon: FaLandmark, num: '03' },
  { title: 'Human Rights', tagline: 'Standing for justice and dignity', services: ['Rights violations', 'Advocacy', 'Legal protection'], icon: FaShieldHalved, num: '04' },
  { title: 'Civil Matters', tagline: 'Resolving disputes with precision', services: ['Civil disputes', 'Recovery', 'Injunctions', 'Property litigation'], icon: FaScaleBalanced, num: '05' },
  { title: 'Legal Advice', tagline: 'Clarity when you need it most', services: ['Consultation', 'Documentation', 'Strategic advice'], icon: FaFileSignature, num: '06' },
]

export default function PracticeAreas() {
  return (
    <section id="practice" className="py-16 sm:py-20 lg:py-36 bg-[--color-bg] relative overflow-hidden section-amber">
      <div className="absolute inset-0 bg-vibrant" />
      <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full animate-float pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.025), transparent 60%)' }} />
      <div className="absolute bottom-[10%] right-[5%] w-72 h-72 rounded-full animate-float-delayed pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(251,113,133,0.02), transparent 60%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[--color-bg] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-number" style={{ color: 'var(--color-amber)' }}>02 / PRACTICE AREAS</span>
          <div className="accent-line-amber mt-2" />
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 sm:gap-12 lg:gap-20 mt-10 sm:mt-12 items-start">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-[34px] lg:text-[48px] font-display font-black text-[--color-text] leading-[1.06]">
              Comprehensive<span className="text-gradient-amber"> Legal</span> Coverage
            </h2>
            <p className="text-[14px] text-[--color-text-muted] leading-[1.8] mt-4 max-w-[360px]">Expert legal services across six key disciplines, delivered with precision and unwavering dedication.</p>
              <div className="hidden lg:block mt-16">
                <div className="flex items-center gap-3">
                  <div className="accent-line-amber" />
                  <span className="text-[10px] text-[--color-text-dim] font-mono tracking-wider">06 DISCIPLINES</span>
                </div>
              </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {areas.map((area, i) => {
              const Icon = area.icon
              return (
                <motion.div key={area.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                  <TiltCard tiltAmount={5}>
                    <div className="glass-card p-5 group cursor-default">
                      <div className="absolute top-2 right-3 text-[48px] font-display font-black leading-none select-none" style={{ color: 'rgba(251,191,36,0.04)' }}>{area.num}</div>
                      <Icon className="text-lg mb-3" style={{ color: 'var(--color-amber)' }} />
                      <h3 className="text-[14px] font-display font-bold text-[--color-text] mb-0.5 transition-colors group-hover:text-[--color-amber]">{area.title}</h3>
                      <p className="text-[11px] text-[--color-text-dim] italic mb-3 font-serif">{area.tagline}</p>
                      <ul className="space-y-1.5 mb-4">
                        {area.services.map((s) => (
                          <li key={s} className="flex items-center gap-2 text-[12px] text-[--color-text-muted]">
                            <span className="w-1 h-1 rounded-full shrink-0" style={{ background: 'var(--color-amber)' }} />
                            {s}
                          </li>
                        ))}
                      </ul>
                      <Magnetic strength={0.15}>
                        <a href="#connect" className="text-[11px] font-semibold inline-flex items-center gap-1 font-alt transition-colors" style={{ color: 'var(--color-amber)' }}>
                          Consult <FiArrowRight className="text-[10px]" />
                        </a>
                      </Magnetic>
                    </div>
                  </TiltCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
