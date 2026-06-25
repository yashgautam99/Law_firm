import { motion } from 'framer-motion'
import { FiPhone, FiArrowUpRight, FiMapPin, FiClock, FiMail } from 'react-icons/fi'

const contactItems = [
  {
    label: 'Our Office',
    value: 'Office No. 605, 6th Floor, Signature Global Mall, Plot No. 6, Sector 3, Vaishali, Ghaziabad, Uttar Pradesh, India',
    icon: FiMapPin,
  },
  {
    label: 'Phone',
    value: '+91 92052 73065',
    href: 'tel:+919205273065',
    icon: FiPhone,
  },
  {
    label: 'Email',
    value: 'manyog.legal.info@gmail.com',
    href: 'mailto:manyog.legal.info@gmail.com',
    icon: FiMail,
  },
  {
    label: 'Office Hours',
    value: 'Monday – Saturday: 10:00 AM – 7:00 PM',
    icon: FiClock,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[--color-obsidian] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute inset-0 bg-dot-pattern opacity-15" />
        <div className="absolute right-0 top-0 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(249,93,155,0.05), transparent 60%)' }} />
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
          <div className="section-label mx-auto mb-4">Get in Touch</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            Contact <span className="text-gold-gradient">Us</span>
          </h2>
          <p className="text-[--color-steel] mt-3 font-body text-[15px] max-w-lg mx-auto">
            Reach out to us for any legal inquiry or to schedule a consultation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="group flex items-start gap-4 p-4 lg:p-5 rounded-2xl glass-card hover:border-[--color-gold]/25 transition-all duration-300"
                >
                  <div className="icon-badge shrink-0 !w-[44px] !h-[44px] !rounded-xl">
                    <Icon className="text-[16px]" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[--color-gold] uppercase tracking-[0.18em] font-semibold mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a href={item.href} className="text-[--color-silver] hover:text-[--color-gold] transition-colors text-[14px] leading-relaxed">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[--color-steel] text-[13px] leading-[1.65]">{item.value}</p>
                    )}
                  </div>
                </div>
              )
            })}

            {/* Emergency card */}
            <div className="glass-card rounded-2xl p-5 lg:p-6 relative overflow-hidden">
              <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[--color-gold]/30 to-transparent" />
              <div className="absolute inset-0 rounded-2xl"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(249,93,155,0.06), transparent 65%)' }} />
              <div className="relative z-10">
                <p className="text-[11px] text-[--color-gold] uppercase tracking-[0.18em] font-semibold mb-1">Emergency Consultation</p>
                <a
                  href="tel:+919205273065"
                  className="text-[22px] lg:text-[26px] font-display font-black text-[--color-ice] hover:text-[--color-gold] transition-colors inline-flex items-center gap-2"
                >
                  +91 92052 73065
                  <FiArrowUpRight className="text-base" />
                </a>
                <p className="text-[12px] text-[--color-muted] mt-1">Available for urgent legal matters</p>
              </div>
            </div>
          </motion.div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card rounded-3xl overflow-hidden relative h-full min-h-[400px]">
              <iframe
                src="https://maps.google.com/maps?q=Signature+Global+Mall+Vaishali+Ghaziabad&output=embed&z=16"
                className="w-full h-full min-h-[400px] rounded-3xl relative z-10"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              />

              {/* Address overlay */}
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-[--color-void]/90 via-[--color-void]/60 to-transparent pointer-events-none">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[--color-gold]/15 border border-[--color-gold]/25 flex items-center justify-center shrink-0">
                    <FiMapPin className="text-[--color-gold] text-sm" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[--color-gold] uppercase tracking-[0.18em] font-semibold">Our Office</p>
                    <p className="text-[13px] text-[--color-silver] leading-relaxed mt-0.5">
                      Office No. 605, 6th Floor, Signature Global Mall, Sector 3, Vaishali, Ghaziabad, UP
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
