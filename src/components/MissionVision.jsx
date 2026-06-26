import { motion } from 'framer-motion'
import { FiTarget, FiEye } from 'react-icons/fi'

const items = [
  { title: 'Our Vision', text: 'To be recognized as a trusted and respected legal chamber known for excellence in advocacy, ethical practice, and unwavering commitment to justice — setting the benchmark for legal representation in India.', tagline: 'Excellence . Advocacy . Justice', icon: FiEye, num: 'V' },
  { title: 'Our Mission', text: 'To provide accessible, reliable, and result-oriented legal services while maintaining the highest standards of professional ethics, integrity, and client care — making justice reachable for all.', tagline: 'Accessible . Reliable . Result-Oriented', icon: FiTarget, num: 'M' },
]

export default function MissionVision() {
  return (
    <section id="mission-vision" className="py-24 lg:py-32 bg-[--color-bg-alt] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="section-label mx-auto mb-4">Purpose & Direction</div>
          <h2 className="text-[34px] lg:text-[46px] font-display font-black text-[--color-text] leading-tight">
            Mission & <span className="text-accent-gradient">Vision</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: i * 0.12 }} viewport={{ once: true }} className="group relative card p-8 lg:p-10 overflow-hidden">
                <div className="absolute top-6 right-7 text-[80px] font-display font-black text-[--color-accent]/[0.04] leading-none select-none pointer-events-none">{item.num}</div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(201,169,110,0.05), transparent 60%)' }} />
                <div className="absolute top-0 inset-x-8 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-[--color-accent]/30 to-transparent" />

                <div className="icon-box mb-6 !w-[56px] !h-[56px] !rounded-2xl">
                  <Icon className="text-[22px]" />
                </div>

                <h3 className="text-[24px] font-display font-black text-[--color-text] mb-4">{item.title}</h3>
                <p className="text-[14px] text-[--color-text-muted] leading-[1.8] mb-6">{item.text}</p>

                <div className="pt-5 border-t border-[--color-border-light]">
                  <span className="text-[11px] text-[--color-accent] uppercase tracking-[0.22em] font-semibold font-alt">{item.tagline}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
