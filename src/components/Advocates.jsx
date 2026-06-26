import { motion } from 'framer-motion'
import { FiPhone, FiArrowUpRight } from 'react-icons/fi'
import { FaGraduationCap, FaScaleBalanced, FaQuoteLeft } from 'react-icons/fa6'

const advocates = [
  {
    name: 'Advocate Bhumika Batra',
    role: 'Advocate',
    initials: 'BB',
    description: 'Highly qualified legal professional with advanced expertise in criminal law. Brings deep academic knowledge and practical courtroom experience to every case, ensuring thorough preparation and vigorous representation.',
    specialties: ['Criminal Law', 'Constitutional Law', 'Human Rights'],
    education: 'BA LLB, LLM (Criminal Law), PhD',
    phone: '9205273065',
  },
  {
    name: 'Preyanshi Batra',
    role: 'Lawyer',
    initials: 'PB',
    description: 'Dedicated legal professional committed to providing accessible and effective legal solutions. Handles a wide range of matters with meticulous attention to detail and a client-first approach.',
    specialties: ['Civil Law', 'Family Law', 'Legal Advisory'],
    education: 'BA LLB',
    phone: '9217455745',
  },
]

export default function Advocates() {
  return (
    <section id="advocates" className="py-24 lg:py-32 bg-[--color-bg-alt] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="section-label mx-auto mb-4">Our Team</div>
          <h2 className="text-[34px] lg:text-[46px] font-display font-black text-[--color-text] leading-tight">
            Meet Our <span className="text-accent-gradient">Advocates</span>
          </h2>
          <p className="text-[--color-text-muted] mt-3 font-body text-[15px] max-w-lg mx-auto">
            Dedicated legal professionals committed to protecting your rights and delivering justice.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {advocates.map((advocate, i) => (
            <motion.div key={advocate.name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: i * 0.12 }} viewport={{ once: true }} className="group relative card p-8 overflow-hidden">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(circle at 30% 0%, rgba(201,169,110,0.04), transparent 60%)' }} />
              <div className="absolute top-0 left-8 right-8 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-[--color-accent]/30 to-transparent" />

              <div className="flex items-start gap-5 mb-6">
                <div className="relative shrink-0">
                  <div className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center font-display font-black text-2xl text-[--color-bg] shadow-lg ring-2 ring-[--color-accent]/30" style={{ background: 'linear-gradient(135deg, #c9a96e, #a8884a)' }}>
                    {advocate.initials}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[17px] font-display font-bold text-[--color-text] leading-tight mb-0.5">{advocate.name}</h3>
                  <p className="text-[13px] font-semibold text-[--color-accent] font-alt">{advocate.role}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <FaGraduationCap className="text-[--color-text-dim] text-xs shrink-0" />
                    <p className="text-[11px] text-[--color-text-dim] truncate font-body">{advocate.education}</p>
                  </div>
                </div>
              </div>

              <div className="relative mb-6 pl-5 border-l border-[--color-border]">
                <FaQuoteLeft className="absolute -top-1 -left-0.5 text-[10px] text-[--color-accent]/30" />
                <p className="text-[13px] text-[--color-text-muted] leading-[1.8] italic font-serif">{advocate.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {advocate.specialties.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[--color-accent] bg-[--color-accent-muted] border border-[--color-border] px-3 py-1.5 rounded-full font-alt">
                    <FaScaleBalanced className="text-[9px]" />
                    {s}
                  </span>
                ))}
              </div>

              <div className="divider my-5" />

              <a href={`tel:${advocate.phone}`} className="group/link inline-flex items-center gap-2.5 text-[13px] font-semibold text-[--color-text-muted] hover:text-[--color-accent] transition-colors duration-300 font-alt">
                <div className="w-8 h-8 rounded-full bg-[--color-accent-muted] border border-[--color-border] flex items-center justify-center group-hover/link:bg-[--color-accent-muted] transition-colors">
                  <FiPhone className="text-[--color-accent] text-xs" />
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
