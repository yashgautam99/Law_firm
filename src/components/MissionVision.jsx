import { motion } from 'framer-motion'
import { FiTarget, FiEye } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa6'

const items = [
  {
    title: 'Our Vision',
    text: 'To be recognized as a trusted and respected legal chamber known for excellence in advocacy, ethical practice, and unwavering commitment to justice — setting the benchmark for legal representation in India.',
    tagline: 'Excellence · Advocacy · Justice',
    icon: FiEye,
    num: 'V',
  },
  {
    title: 'Our Mission',
    text: 'To provide accessible, reliable, and result-oriented legal services while maintaining the highest standards of professional ethics, integrity, and client care — making justice reachable for all.',
    tagline: 'Accessible · Reliable · Result-Oriented',
    icon: FiTarget,
    num: 'M',
  },
]

export default function MissionVision() {
  return (
    <section id="mission-vision" className="py-20 lg:py-28 bg-[--color-obsidian] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/15 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute inset-0 bg-dot-pattern opacity-15" />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(249,93,155,0.03), transparent 65%)' }} />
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
          <div className="section-label mx-auto mb-4">Purpose & Direction</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            Mission & <span className="text-gold-gradient">Vision</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                viewport={{ once: true }}
                className="group relative glass-card rounded-3xl p-8 lg:p-10 card-hover overflow-hidden"
              >
                {/* Watermark letter */}
                <div className="absolute top-6 right-7 text-[80px] font-display font-black text-[--color-gold]/[0.05] leading-none select-none pointer-events-none">
                  {item.num}
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle at 50% 0%, rgba(249,93,155,0.07), transparent 60%)' }} />
                <div className="absolute top-0 inset-x-8 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-[--color-gold]/40 to-transparent" />

                {/* Icon */}
                <div className="icon-badge mb-6 w-[56px] h-[56px] rounded-2xl">
                  <Icon className="text-[22px]" />
                </div>

                {/* Content */}
                <h3 className="text-[22px] font-display font-black text-[--color-ice] mb-4">{item.title}</h3>
                <p className="text-[14px] text-[--color-steel] leading-[1.8] mb-6">{item.text}</p>

                {/* Tagline */}
                <div className="pt-5 border-t border-[#f95d9b]/[0.08]">
                  <span className="text-[11px] text-[--color-gold] uppercase tracking-[0.22em] font-semibold">{item.tagline}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
