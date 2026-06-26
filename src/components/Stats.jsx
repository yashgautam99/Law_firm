import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiBriefcase, FiStar } from 'react-icons/fi'
import { FaScaleBalanced } from 'react-icons/fa6'

const stats = [
  { number: 15, suffix: '+', label: 'Years of Experience', desc: 'Serving justice since 2010', icon: FiAward },
  { number: 2000, suffix: '+', label: 'Cases Handled', desc: 'Successfully resolved matters', icon: FiBriefcase },
  { number: 98, suffix: '%', label: 'Client Satisfaction', desc: 'Positive client feedback', icon: FiStar },
  { number: 6, suffix: '+', label: 'Practice Areas', desc: 'Comprehensive legal coverage', icon: FaScaleBalanced },
]

function AnimatedCounter({ from, to, suffix }) {
  const [count, setCount] = useState(from)
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    const duration = 2200, steps = 60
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
    <section className="py-24 lg:py-32 bg-[--color-bg] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-accent]/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="section-label mx-auto mb-4">Our Achievements</div>
          <h2 className="text-[34px] lg:text-[46px] font-display font-black text-[--color-text] leading-tight">
            Excellence in <span className="text-accent-gradient">Numbers</span>
          </h2>
          <p className="text-[--color-text-muted] mt-3 font-body text-[15px]">A track record built on trust, dedication and results</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }} className="group relative card p-6 lg:p-8 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(201,169,110,0.05), transparent 60%)' }} />

                <div className="icon-box mx-auto mb-5">
                  <Icon className="text-lg" />
                </div>

                <p className="number-large font-display font-black text-accent-gradient leading-none mb-2">
                  <AnimatedCounter from={0} to={stat.number} suffix={stat.suffix} />
                </p>
                <p className="text-[13px] font-semibold text-[--color-text] mb-1 font-alt">{stat.label}</p>
                <p className="text-[11px] text-[--color-text-dim] font-body">{stat.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
