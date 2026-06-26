import { motion } from 'framer-motion'
import { FiPhone, FiArrowUpRight, FiEye, FiTarget } from 'react-icons/fi'
import { FaGraduationCap, FaQuoteLeft } from 'react-icons/fa6'
import TiltCard from './TiltCard'
import Magnetic from './Magnetic'
import SplitText from './SplitText'


const advocates = [
  { name: 'Adv. Bhumika Batra', role: 'Advocate', initials: 'BB', education: 'BA LLB, LLM, PhD', phone: '9205273065', specialties: ['Criminal Law', 'Constitutional Law', 'Human Rights'], desc: 'Highly qualified legal professional with advanced expertise in criminal law.' },
  { name: 'Preyanshi Batra', role: 'Lawyer', initials: 'PB', education: 'BA LLB', phone: '9217455745', specialties: ['Civil Law', 'Family Law', 'Legal Advisory'], desc: 'Dedicated legal professional providing accessible and effective legal solutions.' },
]

export default function TheChamber() {
  return (
    <section id="chamber" className="py-16 sm:py-20 lg:py-36 bg-[--color-bg] relative overflow-hidden section-teal">
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[--color-bg] to-transparent pointer-events-none" />

      {/* Section-colored floating orb */}
      <div className="absolute top-[10%] right-[5%] w-80 h-80 rounded-full animate-float pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.03), transparent 60%)' }} />
      <div className="absolute bottom-[20%] left-[10%] w-64 h-64 rounded-full animate-float-delayed pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.02), transparent 60%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[--color-bg] to-transparent pointer-events-none" />


      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-number" style={{ color: 'var(--color-teal)' }}>01 / THE CHAMBER</span>
          <div className="accent-line-teal mt-2" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-20 mt-10 sm:mt-12">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SplitText text="Our Advocates" as="h2" className="text-[34px] lg:text-[48px] font-display font-black text-[--color-text] leading-[1.06]" delay={0.1} />
            <p className="text-[14px] text-[--color-text-muted] mt-4 mb-8 max-w-[400px]">Dedicated professionals committed to protecting your rights with excellence and integrity.</p>

            <div className="space-y-5">
              {advocates.map((a, i) => (
                <motion.div key={a.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <TiltCard tiltAmount={6}>
                    <div className="glass-card p-6 group">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-lg text-[--color-bg] shrink-0" style={{ background: 'linear-gradient(135deg, #2dd4bf, #0d9488)' }}>
                          {a.initials}
                        </div>
                        <div>
                          <h3 className="text-[15px] font-display font-bold text-[--color-text]">{a.name}</h3>
                          <p className="text-[12px] text-[--color-accent] font-semibold font-alt">{a.role}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <FaGraduationCap className="text-[--color-text-dim] text-[10px]" />
                            <span className="text-[11px] text-[--color-text-dim]">{a.education}</span>
                          </div>
                        </div>
                      </div>

                      <div className="relative mb-4 pl-4 border-l border-[--color-border]">
                        <FaQuoteLeft className="text-[8px] text-[--color-accent]/30 absolute -top-0.5 -left-1" />
                        <p className="text-[12px] text-[--color-text-muted] leading-[1.7] italic font-serif">{a.desc}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {a.specialties.map((s) => (
                          <span key={s} className="text-[10px] font-semibold border px-2.5 py-1 rounded-full font-alt" style={{ color: 'var(--color-teal)', background: 'rgba(45,212,191,0.08)', borderColor: 'rgba(45,212,191,0.12)' }}>{s}</span>
                        ))}
                      </div>

                      <Magnetic strength={0.15}>
                        <a href={`tel:${a.phone}`} className="inline-flex items-center gap-2 text-[12px] font-semibold text-[--color-text-muted] hover:text-[--color-accent] transition-colors font-alt">
                          <FiPhone className="text-[--color-accent] text-[11px]" /> {a.phone} <FiArrowUpRight className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </Magnetic>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SplitText text="Mission & Vision" as="h2" className="text-[34px] lg:text-[48px] font-display font-black text-[--color-text] leading-[1.06]" delay={0.15} />
            <p className="text-[14px] text-[--color-text-muted] mt-4 mb-8">The principles guiding every case we handle.</p>

            <div className="space-y-6">
              {[
                { title: 'Our Vision', text: 'To be recognized as a trusted legal chamber known for excellence in advocacy, ethical practice, and unwavering commitment to justice.', icon: FiEye, tag: 'Excellence · Advocacy · Justice' },
                { title: 'Our Mission', text: 'To provide accessible, reliable, and result-oriented legal services while maintaining the highest standards of professional ethics.', icon: FiTarget, tag: 'Accessible · Reliable · Result-Oriented' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <motion.div key={item.title} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 15 }} viewport={{ once: true }}>
                    <TiltCard tiltAmount={4}>
                      <div className="glass-card p-6 group">
                        <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl border border-[--color-border] flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ background: 'rgba(167,139,250,0.08)', color: 'var(--color-purple)' }}>
                          <Icon className="text-lg" />
                        </div>
                          <h3 className="text-[16px] font-display font-bold text-[--color-text]">{item.title}</h3>
                        </div>
                        <p className="text-[13px] text-[--color-text-muted] leading-[1.8] mb-4">{item.text}</p>
                        <div className="h-px" style={{ background: 'linear-gradient(to right, rgba(167,139,250,0.2), transparent)' }} />
                        <p className="text-[10px] uppercase tracking-[0.2em] font-semibold mt-3 font-alt" style={{ color: 'var(--color-purple)' }}>{item.tag}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
