import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa6'
import TiltCard from './TiltCard'

const testimonials = [
  { name: 'Rajesh Sharma', role: 'Corporate Client', initials: 'RS', text: 'Exceptional legal counsel with deep knowledge of corporate law. Their attention to detail and strategic approach made all the difference.', rating: 5 },
  { name: 'Priya Mehra', role: 'Family Law Client', initials: 'PM', text: 'Compassionate yet professional handling of my family matter. The advocates showed great empathy while protecting my interests.', rating: 5 },
  { name: 'Amit Verma', role: 'Criminal Defense Client', initials: 'AV', text: 'Thorough preparation and aggressive advocacy in court led to a favorable outcome. Highly recommended for criminal matters.', rating: 5 },
  { name: 'Sunita Gupta', role: 'Civil Litigation Client', initials: 'SG', text: 'Professional, responsive, and extremely knowledgeable. The regular updates and clear communication were greatly appreciated.', rating: 5 },
  { name: 'Vikram Singh', role: 'Startup Founder', initials: 'VS', text: 'Outstanding legal advisory for my startup. From incorporation to contract drafting, the team provided comprehensive support.', rating: 5 },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-36 bg-[--color-bg] relative overflow-hidden section-purple">
      <div className="absolute inset-0 bg-deep" />
      <div className="absolute top-[40%] left-[5%] w-72 h-72 rounded-full animate-float pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.02), transparent 60%)' }} />
      <div className="absolute bottom-[10%] right-[8%] w-80 h-80 rounded-full animate-float-delayed pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.02), transparent 60%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[--color-bg] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <span className="section-number" style={{ color: 'var(--color-purple)' }}>CLIENT TESTIMONIALS</span>
          <div className="w-10 h-0.5 rounded-full mx-auto mt-2" style={{ background: 'var(--color-purple)' }} />
          <h2 className="text-[26px] sm:text-[32px] lg:text-[44px] font-display font-black leading-[1.06] mt-4 mb-2" style={{ color: 'var(--color-text)' }}>
            What Our<span className="text-gradient-purple"> Clients</span> Say
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-8 sm:mt-12">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <TiltCard tiltAmount={5}>
                <div className="glass-card p-5 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm text-[--color-bg] shrink-0" style={{ background: 'linear-gradient(135deg, #a78bfa, #7c3aed)' }}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-[13px] font-display font-semibold text-[--color-text]">{t.name}</p>
                      <p className="text-[10px] font-medium uppercase tracking-wider font-alt" style={{ color: 'var(--color-purple)' }}>{t.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mb-4">{Array.from({ length: t.rating }).map((_, i) => <FiStar key={i} className="text-[12px] fill-current" style={{ color: 'var(--color-purple)' }} />)}</div>
                  <div className="relative pl-4 border-l" style={{ borderColor: 'rgba(167,139,250,0.12)' }}>
                    <FaQuoteLeft className="text-[14px] absolute -top-0.5 -left-0.5" style={{ color: 'rgba(167,139,250,0.08)' }} />
                    <p className="text-[12px] text-[--color-text-muted] leading-[1.7] font-serif italic">&ldquo;{t.text}&rdquo;</p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
