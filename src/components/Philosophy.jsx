import { motion } from 'framer-motion'
import { FiHeart, FiEye, FiBookOpen } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa6'

const pillars = [
  {
    title: 'Every Case Deserves Preparation',
    desc: 'Meticulous research and strategic planning form the bedrock of every case we handle — from first brief to final judgment.',
    icon: FiBookOpen,
    num: '01',
  },
  {
    title: 'Every Client Deserves Attention',
    desc: 'Personalized legal solutions tailored to your unique circumstances and needs — you are never just another case number.',
    icon: FiHeart,
    num: '02',
  },
  {
    title: 'Every Matter Deserves Justice',
    desc: 'Unwavering commitment to securing fair and just outcomes, holding firm to the principles of integrity no matter the stakes.',
    icon: FiEye,
    num: '03',
  },
]

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-20 lg:py-28 bg-[--color-charcoal] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute right-0 top-0 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(249,93,155,0.05), transparent 60%)' }} />
        <div className="absolute inset-0 bg-dot-pattern opacity-15" />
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
          <div className="section-label mx-auto mb-4">Our Foundation</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            The <span className="text-gold-gradient">Philosophy</span> of ManYog Legal
          </h2>
        </motion.div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6 mb-16 lg:mb-20">
          {pillars.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative glass-card rounded-2xl p-7 card-hover overflow-hidden"
              >
                {/* Number watermark */}
                <div className="absolute top-4 right-5 text-[64px] font-display font-black text-[--color-gold]/[0.04] leading-none select-none pointer-events-none">
                  {item.num}
                </div>

                <div className="icon-badge mb-5">
                  <Icon className="text-xl" />
                </div>
                <h3 className="text-[15px] font-display font-bold text-[--color-ice] mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[--color-steel] leading-[1.75]">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Quote block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 rounded-3xl"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(249,93,155,0.07), transparent 60%)' }} />
            <div className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[--color-gold]/40 to-transparent" />

            <FaQuoteLeft className="text-[48px] text-[--color-gold]/15 mx-auto mb-6" />

            <blockquote className="text-[16px] lg:text-[19px] font-serif italic text-[--color-silver] leading-[1.8] relative z-10 mb-8">
              At The ManYog Legal Avenue, we believe that effective legal representation is built on
              thorough preparation, unwavering dedication to each client, and a deep commitment to
              securing justice. Our philosophy is rooted in the belief that every individual deserves
              equal access to justice.
            </blockquote>

            <div className="flex flex-wrap justify-center gap-3">
              {['Compassion', 'Excellence', 'Integrity'].map((word) => (
                <span
                  key={word}
                  className="text-[11px] text-[--color-gold] uppercase tracking-[0.2em] font-semibold border border-[--color-gold]/25 px-5 py-2 rounded-full hover:bg-[--color-gold]/10 transition-colors duration-300 cursor-default"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
