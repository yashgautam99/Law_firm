import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiBriefcase, FiStar, FiUsers } from 'react-icons/fi'
import { FaScaleBalanced } from 'react-icons/fa6'

const stats = [
  { number: 15,   suffix: '+', label: 'Years of Experience',    desc: 'Serving justice since 2010',    icon: FiAward },
  { number: 2000, suffix: '+', label: 'Cases Handled',          desc: 'Successfully resolved matters', icon: FiBriefcase },
  { number: 98,   suffix: '%', label: 'Client Satisfaction',    desc: 'Positive client feedback',      icon: FiStar },
  { number: 6,    suffix: '+', label: 'Practice Areas',         desc: 'Comprehensive legal coverage',  icon: FaScaleBalanced },
]

function AnimatedCounter({ from, to, suffix }) {
  const [count, setCount]     = useState(from)
  const ref                   = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const duration = 2200
    const steps = 60
    const increment = (to - from) / steps
    let current = from
    const timer = setInterval(() => {
      current += increment
      if (current >= to) { setCount(to); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [from, to, visible])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  return (
    <section id="chamber" className="py-20 lg:py-28 bg-[--color-deep] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/10 to-transparent" />
        <div className="absolute inset-0 bg-dot-pattern opacity-20" />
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
          <div className="section-label mx-auto mb-4">Our Achievements</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            Excellence in <span className="text-gold-gradient">Numbers</span>
          </h2>
          <p className="text-[--color-steel] mt-3 font-body text-[15px]">
            A track record built on trust, dedication and results
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="group relative glass-card rounded-2xl p-6 lg:p-7 text-center card-hover overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle at 50% 0%, rgba(249,93,155,0.06), transparent 60%)' }} />

                <div className="icon-badge mx-auto mb-5">
                  <Icon className="text-lg" />
                </div>

                <p className="text-[36px] lg:text-[44px] font-display font-black text-gold-gradient leading-none mb-2">
                  <AnimatedCounter from={0} to={stat.number} suffix={stat.suffix} />
                </p>
                <p className="text-[13px] font-semibold text-[--color-silver] mb-1">{stat.label}</p>
                <p className="text-[11px] text-[--color-muted] font-body">{stat.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
