import { motion } from 'framer-motion'
import { FiPhone, FiArrowUpRight, FiLinkedin } from 'react-icons/fi'
import { FaGraduationCap, FaScaleBalanced } from 'react-icons/fa6'

const advocates = [
  {
    name: 'Advocate Bhumika Batra',
    role: 'Senior Advocate',
    initials: 'BB',
    description:
      'Highly qualified legal professional with advanced expertise in criminal law. Brings deep academic knowledge and practical courtroom experience to every case, ensuring thorough preparation and vigorous representation.',
    specialties: ['Criminal Law', 'Constitutional Law', 'Human Rights'],
    education: 'BA LLB, LLM (Criminal Law), PhD',
    phone: '9205273065',
    color: '#fa7db0',
  },
  {
    name: 'Preyanshi Batra',
    role: 'Lawyer',
    initials: 'PB',
    description:
      'Dedicated legal professional committed to providing accessible and effective legal solutions. Handles a wide range of matters with meticulous attention to detail and a client-first approach.',
    specialties: ['Civil Law', 'Family Law', 'Legal Advisory'],
    education: 'BA LLB',
    phone: '9217455745',
    color: '#fc9dc5',
  },
]

export default function Advocates() {
  return (
    <section id="advocates" className="py-20 lg:py-28 bg-[--color-obsidian] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/15 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(249,93,155,0.04), transparent 60%)' }} />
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
          <div className="section-label mx-auto mb-4">Our Team</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            Meet Our <span className="text-gold-gradient">Advocates</span>
          </h2>
          <p className="text-[--color-steel] mt-3 font-body text-[15px] max-w-lg mx-auto">
            Dedicated legal professionals committed to protecting your rights and delivering justice.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {advocates.map((advocate, i) => (
            <motion.div
              key={advocate.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="group relative glass-card rounded-3xl p-7 lg:p-8 card-hover overflow-hidden"
            >
              {/* Corner glow on hover */}
              <div className="absolute top-0 right-0 w-40 h-40 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at top right, ${advocate.color}10, transparent 70%)` }} />

              {/* Top row: avatar + info */}
              <div className="flex items-start gap-4 mb-5">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div
                    className="w-[68px] h-[68px] rounded-2xl flex items-center justify-center font-display font-black text-xl text-[--color-void] shadow-lg ring-2"
                    style={{
                      background: `linear-gradient(135deg, ${advocate.color}, ${advocate.color}99)`,
                      ringColor: `${advocate.color}40`,
                    }}
                  >
                    {advocate.initials}
                  </div>

                </div>

                {/* Name + role */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[16px] font-display font-bold text-[--color-ice] leading-tight mb-0.5">
                    {advocate.name}
                  </h3>
                  <p className="text-[13px] font-semibold text-[--color-gold]">{advocate.role}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <FaGraduationCap className="text-[--color-muted] text-xs shrink-0" />
                    <p className="text-[11px] text-[--color-muted] truncate">{advocate.education}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-[13px] text-[--color-steel] leading-[1.7] mb-5">{advocate.description}</p>

              {/* Specialties */}
              <div className="flex flex-wrap gap-2 mb-6">
                {advocate.specialties.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[--color-gold] bg-[--color-gold]/10 border border-[--color-gold]/20 px-3 py-1.5 rounded-full"
                  >
                    <FaScaleBalanced className="text-[9px]" />
                    {s}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="divider-gold mb-5" />

              {/* Footer: phone */}
              <a
                href={`tel:${advocate.phone}`}
                className="group/link inline-flex items-center gap-2.5 text-[13px] font-semibold text-[--color-silver] hover:text-[--color-gold] transition-colors duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-[--color-gold]/10 border border-[--color-gold]/20 flex items-center justify-center group-hover/link:bg-[--color-gold]/20 transition-colors">
                  <FiPhone className="text-[--color-gold] text-xs" />
                </div>
                {advocate.phone}
                <FiArrowUpRight className="text-xs opacity-0 group-hover/link:opacity-100 transition-opacity" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
