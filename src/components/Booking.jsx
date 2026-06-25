import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiUser, FiPhone, FiMail, FiCalendar, FiClock,
  FiMessageSquare, FiArrowRight, FiCheckCircle, FiChevronDown
} from 'react-icons/fi'
import { FaScaleBalanced } from 'react-icons/fa6'
import emailjs from '@emailjs/browser'

const labelIcon = 'absolute left-4 top-1/2 -translate-y-1/2 text-[--color-gold] text-sm pointer-events-none'

const practices = [
  'Criminal Defence & Bail Matters',
  'Family & Matrimonial Law',
  'Constitutional Remedies & Writ Jurisdiction',
  'Human Rights Protection & Litigation',
  'Civil Matters',
  'Legal Opinions & Advice',
]

const timeSlots = [
  '10:00 AM – 11:00 AM', '11:00 AM – 12:00 PM', '12:00 PM – 1:00 PM',
  '2:00 PM – 3:00 PM', '3:00 PM – 4:00 PM', '4:00 PM – 5:00 PM', '5:00 PM – 6:00 PM',
]

export default function Booking() {
  const [step, setStep] = useState('form')
  const [form, setForm] = useState({ name: '', phone: '', email: '', practice: '', date: '', time: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim())  errs.name = 'Name is required'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    else if (!/^\+?[\d\s\-]{8,15}$/.test(form.phone)) errs.phone = 'Invalid phone number'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email'
    if (!form.practice)     errs.practice = 'Select a practice area'
    if (!form.date)         errs.date = 'Select a date'
    if (!form.time)         errs.time = 'Select a time slot'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSending(true)

    const data = {
      full_name: form.name,
      phone: form.phone,
      email: form.email,
      practice_area: form.practice,
      preferred_date: form.date,
      preferred_time: form.time,
      message: form.message,
    }

    emailjs.send('service_p4c9wm9', 'template_mh2tpdj', data, '7TVoNM_-YpjVE7f16')
      .then(() => {
        setSending(false)
        setStep('success')
      }).catch(() => {
        setSending(false)
        alert('Failed to book. Please email us at manyog.legal.info@gmail.com')
      })
  }

  const inputClass = `input-dark pl-9`
  const selectClass = `input-dark pl-9 pr-10 appearance-none cursor-pointer`

  return (
    <section id="booking" className="py-20 lg:py-28 bg-[--color-deep] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute inset-0 bg-dot-pattern opacity-20" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(249,93,155,0.04), transparent 65%)' }} />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="section-label mx-auto mb-4">Book a Consultation</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            Schedule Your <span className="text-gold-gradient">Meeting</span>
          </h2>
          <p className="text-[--color-steel] mt-3 font-body text-[15px] max-w-lg mx-auto">
            Take the first step towards resolving your legal matter. We'll confirm your appointment within 24 hours.
          </p>
        </motion.div>

        {step === 'form' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-3xl p-7 lg:p-10 relative overflow-hidden">
              {/* Top accent */}
              <div className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[--color-gold]/30 to-transparent" />

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-muted] uppercase tracking-[0.15em] mb-2">Full Name</label>
                    <div className="relative">
                      <FiUser className={labelIcon} />
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name" className={inputClass} />
                    </div>
                    {errors.name && <p className="text-[--color-error] text-[11px] mt-1.5">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-muted] uppercase tracking-[0.15em] mb-2">Phone Number</label>
                    <div className="relative">
                      <FiPhone className={labelIcon} />
                      <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210" className={inputClass} />
                    </div>
                    {errors.phone && <p className="text-[--color-error] text-[11px] mt-1.5">{errors.phone}</p>}
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-muted] uppercase tracking-[0.15em] mb-2">Email Address</label>
                    <div className="relative">
                      <FiMail className={labelIcon} />
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@email.com" className={inputClass} />
                    </div>
                    {errors.email && <p className="text-[--color-error] text-[11px] mt-1.5">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-muted] uppercase tracking-[0.15em] mb-2">Practice Area</label>
                    <div className="relative">
                      <FaScaleBalanced className={labelIcon} />
                      <select value={form.practice} onChange={(e) => setForm({ ...form, practice: e.target.value })}
                        className={selectClass} style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <option value="" style={{ background: '#111118' }}>Select practice area</option>
                        {practices.map((p) => <option key={p} value={p} style={{ background: '#111118' }}>{p}</option>)}
                      </select>
                      <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[--color-muted] text-sm pointer-events-none" />
                    </div>
                    {errors.practice && <p className="text-[--color-error] text-[11px] mt-1.5">{errors.practice}</p>}
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-muted] uppercase tracking-[0.15em] mb-2">Preferred Date</label>
                    <div className="relative">
                      <FiCalendar className={labelIcon} />
                      <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="input-dark pl-9 pr-4" style={{ colorScheme: 'dark' }} />
                    </div>
                    {errors.date && <p className="text-[--color-error] text-[11px] mt-1.5">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-muted] uppercase tracking-[0.15em] mb-2">Preferred Time Slot</label>
                    <div className="relative">
                      <FiClock className={labelIcon} />
                      <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className={selectClass} style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <option value="" style={{ background: '#111118' }}>Select time slot</option>
                        {timeSlots.map((t) => <option key={t} value={t} style={{ background: '#111118' }}>{t}</option>)}
                      </select>
                      <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[--color-muted] text-sm pointer-events-none" />
                    </div>
                    {errors.time && <p className="text-[--color-error] text-[11px] mt-1.5">{errors.time}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[11px] font-semibold text-[--color-muted] uppercase tracking-[0.15em] mb-2">Case Brief / Message</label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-4 top-4 text-[--color-gold] text-sm pointer-events-none" />
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Briefly describe your legal matter..."
                      className="input-dark pl-9 resize-none"
                    />
                  </div>
                </div>

                <button type="submit" disabled={sending} className="btn-gold w-full mt-2 group disabled:opacity-60">
                  {sending ? 'Booking...' : 'Book Consultation'}
                  {sending ? '' : <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />}
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-3xl p-10 lg:p-14 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[--color-gold]/30 to-transparent" />
            <div className="absolute inset-0"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(249,93,155,0.06), transparent 60%)' }} />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[--color-gold]/15 border border-[--color-gold]/25 flex items-center justify-center mx-auto mb-6 animate-pulse-gold">
                <FiCheckCircle className="text-[28px] text-[--color-gold]" />
              </div>
              <h3 className="text-[26px] font-display font-black text-[--color-ice] mb-3">Consultation Booked!</h3>
              <p className="text-[--color-steel] text-[14px] leading-[1.8] max-w-md mx-auto mb-6">
                Thank you, <strong className="text-[--color-ice]">{form.name}</strong>. Your request has been received. We'll send confirmation to{' '}
                <strong className="text-[--color-gold]">{form.email}</strong> within 24 hours.
              </p>
              <p className="text-[11px] text-[--color-muted] font-mono bg-[#f95d9b]/[0.03] border border-[#f95d9b]/[0.08] px-4 py-2 rounded-lg inline-block">
                REF: CONF-{Date.now().toString(36).toUpperCase()}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
