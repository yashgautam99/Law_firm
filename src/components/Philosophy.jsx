import { motion } from 'framer-motion'
import { FiHeart, FiEye, FiBookOpen } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa6'
import TiltCard from './TiltCard'
import SplitText from './SplitText'


const pillars = [
  { title: 'Every Case Deserves Preparation', desc: 'Meticulous research and strategic planning form the bedrock of every case — from first brief to final judgment.', icon: FiBookOpen, num: '01' },
  { title: 'Every Client Deserves Attention', desc: 'Personalized legal solutions tailored to your unique circumstances — you are never just another case number.', icon: FiHeart, num: '02' },
  { title: 'Every Matter Deserves Justice', desc: 'Unwavering commitment to securing fair and just outcomes, holding firm to integrity no matter the stakes.', icon: FiEye, num: '03' },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-16 sm:py-20 lg:py-36 bg-[--color-bg] relative overflow-hidden section-purple">
      <div className="absolute inset-0 bg-deep" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[--color-bg] to-transparent pointer-events-none" />

      <div className="absolute top-[15%] right-[8%] w-72 h-72 rounded-full animate-float-slow pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.025), transparent 60%)' }} />
      <div className="absolute bottom-[30%] left-[5%] w-80 h-80 rounded-full animate-float pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(251,113,133,0.02), transparent 60%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[--color-bg] to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-number" style={{ color: 'var(--color-purple)' }}>03 / PHILOSOPHY</span>
          <div className="accent-line-purple mt-2" />
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1px_1.2fr] gap-10 sm:gap-14 lg:gap-20 mt-10 sm:mt-12">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SplitText text="The Philosophy" as="h2" className="text-[34px] lg:text-[48px] font-display font-black leading-[1.06]" delay={0.1} style={{ color: 'var(--color-text)' }} />
            <p className="text-[14px] text-[--color-text-muted] leading-[1.8] mt-4 max-w-[380px]">Three core beliefs that define our practice of law and our relationship with every client.</p>

            <div className="hidden lg:block mt-12">
              <TiltCard tiltAmount={3}>
                <div className="glass-card p-7 relative">
                  <FaQuoteLeft className="text-[28px] mb-4" style={{ color: 'rgba(167,139,250,0.12)' }} />
                  <blockquote className="text-[14px] font-serif italic text-[--color-text-muted] leading-[1.8]">
                    Effective legal representation is built on thorough preparation, unwavering dedication to each client, and a deep commitment to securing justice.
                  </blockquote>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {['Compassion', 'Excellence', 'Integrity'].map((w) => (
                      <span key={w} className="text-[10px] uppercase tracking-[0.15em] font-semibold border px-3 py-1.5 rounded-full font-alt" style={{ color: 'var(--color-purple)', borderColor: 'rgba(167,139,250,0.15)' }}>{w}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>

          <div className="hidden lg:block w-px bg-gradient-to-b from-transparent via-[--color-purple]/10 to-transparent" />

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="hidden lg:block absolute top-0 bottom-0 left-0 w-px ml-[19px]" style={{ background: 'linear-gradient(to bottom, var(--color-purple), rgba(167,139,250,0.1), transparent)' }} />

            <div className="space-y-8 lg:pl-14">
              {pillars.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    <div className="relative group">
                      <div className="hidden lg:flex absolute -left-14 top-1 w-10 h-10 rounded-full bg-[--color-bg-card] border-2 items-center justify-center transition-all z-10" style={{ borderColor: 'rgba(167,139,250,0.2)', color: 'var(--color-purple)' }}>
                        <Icon className="text-sm" />
                      </div>
                      <TiltCard tiltAmount={4}>
                        <div className="glass-card p-5 group-hover:border-[--color-border-strong] transition-colors">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="lg:hidden w-8 h-8 rounded-full border flex items-center justify-center" style={{ background: 'rgba(167,139,250,0.08)', borderColor: 'rgba(167,139,250,0.12)', color: 'var(--color-purple)' }}>
                              <Icon className="text-xs" />
                            </div>
                            <span className="text-[10px] font-mono" style={{ color: 'rgba(167,139,250,0.4)' }}>{item.num}</span>
                          </div>
                          <h3 className="text-[15px] font-display font-bold text-[--color-text] mb-2">{item.title}</h3>
                          <p className="text-[13px] text-[--color-text-muted] leading-[1.8]">{item.desc}</p>
                        </div>
                      </TiltCard>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <div className="mt-10 lg:hidden">
              <TiltCard tiltAmount={3}>
                <div className="glass-card p-6">
                  <FaQuoteLeft className="text-[22px] mb-3" style={{ color: 'rgba(167,139,250,0.12)' }} />
                  <blockquote className="text-[13px] font-serif italic text-[--color-text-muted] leading-[1.7]">
                    Effective legal representation is built on thorough preparation, unwavering dedication to each client, and a deep commitment to securing justice.
                  </blockquote>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {['Compassion', 'Excellence', 'Integrity'].map((w) => (
                      <span key={w} className="text-[10px] uppercase tracking-[0.15em] font-semibold border px-3 py-1.5 rounded-full font-alt" style={{ color: 'var(--color-purple)', borderColor: 'rgba(167,139,250,0.15)' }}>{w}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
