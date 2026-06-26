import { motion } from 'framer-motion'
import { FiPhone, FiArrowUpRight, FiMapPin, FiClock, FiMail } from 'react-icons/fi'

const contactItems = [
  { label: 'Our Office', value: 'Office No. 605, 6th Floor, Signature Global Mall, Plot No. 6, Sector 3, Vaishali, Ghaziabad, Uttar Pradesh, India', icon: FiMapPin },
  { label: 'Phone', value: '+91 92052 73065', href: 'tel:+919205273065', icon: FiPhone },
  { label: 'Email', value: 'manyog.legal.info@gmail.com', href: 'mailto:manyog.legal.info@gmail.com', icon: FiMail },
  { label: 'Office Hours', value: 'Monday - Saturday: 10:00 AM - 7:00 PM', icon: FiClock },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-[--color-bg] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/10 to-transparent" />
      <div className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle at top right, rgba(201,169,110,0.03), transparent 60%)' }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="section-label mx-auto mb-4">Get in Touch</div>
          <h2 className="text-[34px] lg:text-[46px] font-display font-black text-[--color-text] leading-tight">
            Contact <span className="text-accent-gradient">Us</span>
          </h2>
          <p className="text-[--color-text-muted] mt-3 font-body text-[15px] max-w-lg mx-auto">Reach out to us for any legal inquiry or to schedule a consultation.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} viewport={{ once: true }} className="space-y-4">
            {contactItems.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="group flex items-start gap-4 p-4 lg:p-5 rounded-2xl card hover:border-[--color-accent]/25 transition-all duration-300">
                  <div className="icon-box shrink-0 !w-[44px] !h-[44px] !rounded-xl">
                    <Icon className="text-[16px]" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[--color-accent] uppercase tracking-[0.18em] font-semibold mb-1 font-alt">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-[--color-text-secondary] hover:text-[--color-accent] transition-colors text-[14px] leading-relaxed">{item.value}</a>
                    ) : (
                      <p className="text-[--color-text-muted] text-[13px] leading-[1.65]">{item.value}</p>
                    )}
                  </div>
                </div>
              )
            })}

            <div className="card-glow p-5 lg:p-6 relative overflow-hidden">
              <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[--color-accent]/30 to-transparent" />
              <div className="relative z-10">
                <p className="text-[11px] text-[--color-accent] uppercase tracking-[0.18em] font-semibold mb-1 font-alt">Emergency Consultation</p>
                <a href="tel:+919205273065" className="text-[24px] lg:text-[28px] font-display font-black text-[--color-text] hover:text-[--color-accent] transition-colors inline-flex items-center gap-2">
                  +91 92052 73065 <FiArrowUpRight className="text-base" />
                </a>
                <p className="text-[12px] text-[--color-text-dim] mt-1">Available for urgent legal matters</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.08 }} viewport={{ once: true }} className="relative">
            <div className="card overflow-hidden relative h-full min-h-[400px]">
              <iframe src="https://maps.google.com/maps?q=Signature+Global+Mall+Vaishali+Ghaziabad&output=embed&z=16" className="w-full h-full min-h-[400px] relative z-10" allowFullScreen referrerPolicy="no-referrer-when-downgrade" title="Office Location" />
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-[--color-bg]/90 via-[--color-bg]/60 to-transparent pointer-events-none">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[--color-accent-muted] border border-[--color-border] flex items-center justify-center shrink-0">
                    <FiMapPin className="text-[--color-accent] text-sm" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[--color-accent] uppercase tracking-[0.18em] font-semibold font-alt">Our Office</p>
                    <p className="text-[13px] text-[--color-text-secondary] leading-relaxed mt-0.5">Office No. 605, 6th Floor, Signature Global Mall, Sector 3, Vaishali, Ghaziabad, UP</p>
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
