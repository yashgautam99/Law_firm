import { motion } from 'framer-motion'
import { FiUsers, FiShield, FiBookOpen, FiEye, FiTarget, FiLock, FiZap, FiAward } from 'react-icons/fi'
import TiltCard from './TiltCard'


const reasons = [
  { title: 'Client-Focused', desc: 'Every strategy built around your unique needs.', icon: FiUsers },
  { title: 'Ethical Practice', desc: 'Highest standards of professional ethics.', icon: FiShield },
  { title: 'Deep Research', desc: 'Thorough research backs every strategy.', icon: FiBookOpen },
  { title: 'Transparent', desc: 'Regular updates keep you fully informed.', icon: FiEye },
  { title: 'Strategic', desc: 'Proactive, forward-thinking strategies.', icon: FiTarget },
  { title: 'Confidential', desc: 'Strictest privacy standards for your data.', icon: FiLock },
  { title: 'Responsive', desc: 'All inquiries acknowledged within 24 hours.', icon: FiZap },
  { title: 'Dedicated', desc: 'Vigilant advocacy in and out of court.', icon: FiAward },
]

export default function WhyChooseUs() {
  return (
    <section className="py-14 sm:py-16 lg:py-32 bg-[--color-bg] relative overflow-hidden section-coral">
      <div className="absolute inset-0 bg-vibrant" />
      <div className="absolute top-[20%] right-[10%] w-80 h-80 rounded-full animate-float pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(251,113,133,0.02), transparent 60%)' }} />
      <div className="absolute bottom-[10%] left-[5%] w-60 h-60 rounded-full animate-float-delayed pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.02), transparent 60%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[--color-bg] to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <span className="section-number" style={{ color: 'var(--color-coral)' }}>WHY CHOOSE US</span>
          <div className="w-10 h-0.5 rounded-full mx-auto mt-2" style={{ background: 'var(--color-coral)' }} />
          <h2 className="text-[26px] sm:text-[32px] lg:text-[44px] font-display font-black leading-[1.06] mt-4 mb-2" style={{ color: 'var(--color-text)' }}>
            Eight Pillars of<span className="text-gradient-coral"> Excellence</span>
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[--color-text-muted] max-w-md mx-auto">The values that define our approach to every case and client relationship.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 sm:mt-12">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <motion.div key={reason.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                <TiltCard tiltAmount={4}>
                  <div className="glass-card p-5 lg:p-5 text-center cursor-default">
                    <div className="w-10 h-10 rounded-xl border flex items-center justify-center mx-auto mb-3" style={{ background: 'rgba(251,113,133,0.08)', borderColor: 'rgba(251,113,133,0.12)', color: 'var(--color-coral)' }}>
                      <Icon className="text-sm" />
                    </div>
                    <h3 className="text-[13px] sm:text-[13px] lg:text-[14px] font-alt font-bold mb-1.5" style={{ color: 'var(--color-text)' }}>{reason.title}</h3>
                    <p className="text-[11px] sm:text-[11px] lg:text-[12px] text-[--color-text-dim] leading-[1.5]">{reason.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
