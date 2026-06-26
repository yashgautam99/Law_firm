import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiUser, FiPhone, FiMail, FiCalendar, FiClock, FiMessageSquare, FiArrowRight, FiCheckCircle, FiChevronDown } from 'react-icons/fi'
import { FaScaleBalanced } from 'react-icons/fa6'
import emailjs from '@emailjs/browser'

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
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    else if (!/^\+?[\d\s\-]{8,15}$/.test(form.phone)) errs.phone = 'Invalid phone number'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email'
    if (!form.practice) errs.practice = 'Select a practice area'
    if (!form.date) errs.date = 'Select a date'
    if (!form.time) errs.time = 'Select a time slot'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSending(true)
    emailjs.send('service_p4c9wm9', 'template_132vzrr', {
      full_name: form.name, phone: form.phone, email: form.email,
      practice_area: form.practice, preferred_date: form.date, preferred_time: form.time, message: form.message,
    }, '4lFNGLUtfOQiT5NNn')
      .then(() => { setSending(false); setStep('success') })
      .catch(() => { setSending(false); alert('Failed to book. Please email us at manyog.legal.info@gmail.com') })
  }

  return (
    <section id="booking" className="py-24 lg:py-32 bg-[--color-bg-alt] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/20 to-transparent" />

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="section-label mx-auto mb-4">Book a Consultation</div>
          <h2 className="text-[34px] lg:text-[46px] font-display font-black text-[--color-text] leading-tight">
            Schedule Your <span className="text-accent-gradient">Meeting</span>
          </h2>
          <p className="text-[--color-text-muted] mt-3 font-body text-[15px] max-w-lg mx-auto">Take the first step towards resolving your legal matter. We'll confirm your appointment within 24 hours.</p>
        </motion.div>

        {step === 'form' && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
            <div className="card-glow p-7 lg:p-10 relative overflow-hidden">
              <div className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[--color-accent]/30 to-transparent" />

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-text-dim] uppercase tracking-[0.15em] mb-2 font-alt">Full Name</label>
                    <div className="relative">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-accent] text-sm pointer-events-none" />
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" className="input-theme pl-9" />
                    </div>
                    {errors.name && <p className="text-[#e74c3c] text-[11px] mt-1.5">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-text-dim] uppercase tracking-[0.15em] mb-2 font-alt">Phone Number</label>
                    <div className="relative">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-accent] text-sm pointer-events-none" />
                      <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" className="input-theme pl-9" />
                    </div>
                    {errors.phone && <p className="text-[#e74c3c] text-[11px] mt-1.5">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-text-dim] uppercase tracking-[0.15em] mb-2 font-alt">Email Address</label>
                    <div className="relative">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-accent] text-sm pointer-events-none" />
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className="input-theme pl-9" />
                    </div>
                    {errors.email && <p className="text-[#e74c3c] text-[11px] mt-1.5">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-text-dim] uppercase tracking-[0.15em] mb-2 font-alt">Practice Area</label>
                    <div className="relative">
                      <FaScaleBalanced className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-accent] text-sm pointer-events-none" />
                      <select value={form.practice} onChange={(e) => setForm({ ...form, practice: e.target.value })} className="input-theme pl-9 pr-10 appearance-none cursor-pointer">
                        <option value="" className="bg-[--color-bg]">Select practice area</option>
                        {practices.map((p) => <option key={p} value={p} className="bg-[--color-bg]">{p}</option>)}
                      </select>
                      <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[--color-text-dim] text-sm pointer-events-none" />
                    </div>
                    {errors.practice && <p className="text-[#e74c3c] text-[11px] mt-1.5">{errors.practice}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-text-dim] uppercase tracking-[0.15em] mb-2 font-alt">Preferred Date</label>
                    <div className="relative">
                      <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-accent] text-sm pointer-events-none" />
                      <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input-theme pl-9" />
                    </div>
                    {errors.date && <p className="text-[#e74c3c] text-[11px] mt-1.5">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[--color-text-dim] uppercase tracking-[0.15em] mb-2 font-alt">Preferred Time Slot</label>
                    <div className="relative">
                      <FiClock className="absolute left-4 top-1/2 -translate-y-1/2 text-[--color-accent] text-sm pointer-events-none" />
                      <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="input-theme pl-9 pr-10 appearance-none cursor-pointer">
                        <option value="" className="bg-[--color-bg]">Select time slot</option>
                        {timeSlots.map((t) => <option key={t} value={t} className="bg-[--color-bg]">{t}</option>)}
                      </select>
                      <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[--color-text-dim] text-sm pointer-events-none" />
                    </div>
                    {errors.time && <p className="text-[#e74c3c] text-[11px] mt-1.5">{errors.time}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[--color-text-dim] uppercase tracking-[0.15em] mb-2 font-alt">Case Brief / Message</label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-4 top-4 text-[--color-accent] text-sm pointer-events-none" />
                    <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Briefly describe your legal matter..." className="input-theme pl-9 resize-none" />
                  </div>
                </div>

                <button type="submit" disabled={sending} className="btn-primary w-full mt-2 group disabled:opacity-60">
                  {sending ? 'Booking...' : 'Book Consultation'}
                  {sending ? '' : <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />}
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="card-glow p-10 lg:p-14 text-center relative overflow-hidden">
            <div className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[--color-accent]/30 to-transparent" />
            <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,169,110,0.05), transparent 60%)' }} />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[--color-accent-muted] border border-[--color-border] flex items-center justify-center mx-auto mb-6 animate-pulse-accent">
                <FiCheckCircle className="text-[28px] text-[--color-accent]" />
              </div>
              <h3 className="text-[26px] font-display font-black text-[--color-text] mb-3">Consultation Booked!</h3>
              <p className="text-[--color-text-muted] text-[14px] leading-[1.8] max-w-md mx-auto mb-6">
                Thank you, <strong className="text-[--color-text]">{form.name}</strong>. Your request has been received. We'll send confirmation to{' '}
                <strong className="text-[--color-accent]">{form.email}</strong> within 24 hours.
              </p>
              <p className="text-[11px] text-[--color-text-dim] font-mono bg-[--color-accent-muted] border border-[--color-border] px-4 py-2 rounded-lg inline-block">
                REF: CONF-{Date.now().toString(36).toUpperCase()}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
