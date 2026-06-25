import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa6'

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Corporate Client',
    initials: 'RS',
    text: 'Exceptional legal counsel with deep knowledge of corporate law. The team at ManYog Legal Avenue provided outstanding representation in our contract dispute. Their attention to detail and strategic approach made all the difference.',
    rating: 5,
  },
  {
    name: 'Priya Mehra',
    role: 'Family Law Client',
    initials: 'PM',
    text: 'I am grateful for the compassionate yet professional handling of my family matter. The advocates showed great empathy while being fiercely protective of my interests. Truly a blessing during a difficult time.',
    rating: 5,
  },
  {
    name: 'Amit Verma',
    role: 'Criminal Defense Client',
    initials: 'AV',
    text: 'When I needed the best criminal defense, ManYog Legal Avenue stood by me. Their thorough preparation and aggressive advocacy in court led to a favorable outcome. Highly recommended for criminal matters.',
    rating: 5,
  },
  {
    name: 'Sunita Gupta',
    role: 'Civil Litigation Client',
    initials: 'SG',
    text: 'Professional, responsive, and extremely knowledgeable. They guided me through every step of my civil case and ensured I understood all my options. The regular updates and clear communication were greatly appreciated.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Startup Founder',
    initials: 'VS',
    text: 'Outstanding legal advisory for my startup. From incorporation to contract drafting, the team provided comprehensive legal support that gave me peace of mind to focus on growing my business.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  const t = testimonials[current]

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[--color-charcoal] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(249,93,155,0.04), transparent 65%)' }} />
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
          <div className="section-label mx-auto mb-4">Client Testimonials</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            What Our <span className="text-gold-gradient">Clients Say</span>
          </h2>
        </motion.div>

        {/* Testimonial slider */}
        <div className="max-w-2xl mx-auto">
          <div className="glass-card rounded-3xl p-8 lg:p-12 relative overflow-hidden min-h-[320px]">
            {/* Top accent */}
            <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-[--color-gold]/30 to-transparent" />
            {/* Background glow */}
            <div className="absolute inset-0 rounded-3xl"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(249,93,155,0.05), transparent 60%)' }} />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 text-center"
              >
                {/* Avatar */}
                <div
                  className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center font-display font-black text-lg text-[--color-void] mx-auto mb-5 shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #fa7db0, #f95d9b)' }}
                >
                  {t.initials}
                </div>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FiStar key={i} className="text-[--color-gold] text-[15px] fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative mb-6">
                  <FaQuoteLeft className="text-[32px] text-[--color-gold]/10 absolute -top-2 left-0 hidden sm:block" />
                  <blockquote className="text-[--color-steel] text-[14px] lg:text-[16px] leading-[1.8] font-serif italic px-4">
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                </div>

                {/* Divider */}
                <div className="w-10 h-[1px] bg-[--color-gold]/40 mx-auto mb-4" />

                <p className="text-[--color-ice] font-display font-bold text-[17px]">{t.name}</p>
                <p className="text-[--color-gold] text-[12px] font-semibold mt-0.5 uppercase tracking-wider">{t.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[--color-steel] hover:text-[--color-gold] hover:border-[--color-gold]/30 transition-all"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft className="text-lg" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-2 bg-[--color-gold]'
                      : 'w-2 h-2 bg-[#f95d9b]/[0.15] hover:bg-[--color-gold]/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[--color-steel] hover:text-[--color-gold] hover:border-[--color-gold]/30 transition-all"
              aria-label="Next testimonial"
            >
              <FiChevronRight className="text-lg" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
