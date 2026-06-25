import { motion } from 'framer-motion'
import { FiUsers, FiShield, FiBookOpen, FiEye, FiTarget, FiLock, FiZap, FiAward } from 'react-icons/fi'

const reasons = [
  { title: 'Client-Focused',  desc: 'Every strategy is built around your unique needs and circumstances.',          icon: FiUsers },
  { title: 'Ethical Practice',desc: 'Upholding the highest standards of professional ethics in every matter.',     icon: FiShield },
  { title: 'Deep Research',   desc: 'Thorough research and analysis form the backbone of every legal strategy.',    icon: FiBookOpen },
  { title: 'Transparent',     desc: 'Regular updates keep you fully informed about your case at every stage.',     icon: FiEye },
  { title: 'Strategic',       desc: 'We build proactive, forward-thinking strategies for optimal outcomes.',        icon: FiTarget },
  { title: 'Confidential',    desc: 'Your information is protected under the strictest privacy standards.',        icon: FiLock },
  { title: 'Responsive',      desc: 'We acknowledge all client needs and inquiries within 24 hours.',              icon: FiZap },
  { title: 'Dedicated',       desc: 'Vigilant and unwavering advocacy in courtrooms and across negotiations.',     icon: FiAward },
]

export default function WhyChooseUs() {
  return (
    <section id="why-choose" className="py-20 lg:py-28 bg-[--color-deep] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/15 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute inset-0 bg-line-pattern opacity-30" />
        <div className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom right, rgba(249,93,155,0.04), transparent 60%)' }} />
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
          <div className="section-label mx-auto mb-4">Why Choose Us</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            What Sets Us <span className="text-gold-gradient">Apart</span>
          </h2>
          <p className="text-[--color-steel] mt-3 font-body text-[15px] max-w-lg mx-auto">
            Our commitment to excellence and client satisfaction drives everything we do.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="group relative glass-card rounded-2xl p-5 lg:p-6 card-hover overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: 'radial-gradient(circle at 0% 0%, rgba(249,93,155,0.06), transparent 60%)' }} />

                <div className="icon-badge mb-4">
                  <Icon className="text-[18px]" />
                </div>

                <h3 className="text-[14px] font-display font-bold text-[--color-ice] mb-2 group-hover:text-[--color-gold-light] transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-[12px] text-[--color-steel] leading-[1.7]">{reason.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
