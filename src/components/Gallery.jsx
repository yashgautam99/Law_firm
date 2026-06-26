import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import img1 from '../assets/office1.jpeg'
import img2 from '../assets/office2.jpeg'
import img3 from '../assets/office3.jpeg'
import img4 from '../assets/office4.png'
import img5 from '../assets/office5.png'

const images = [
  { src: img1, title: 'Reception', tag: 'Where first impressions are made' },
  { src: img2, title: 'Conference Room', tag: 'Where strategy meets execution' },
  { src: img3, title: 'Consultation Room', tag: 'Private client meetings' },
  { src: img4, title: 'Law Library', tag: 'Research & reference' },
  { src: img5, title: 'Main Office', tag: 'Where justice is crafted' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState({ open: false, index: 0 })
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const cardRefs = useRef([])

  const openLightbox = (i) => setLightbox({ open: true, index: i })
  const goTo = useCallback((i) => setLightbox(s => ({ open: true, index: (i + images.length) % images.length })), [])

  useEffect(() => {
    if (!lightbox.open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox({ open: false, index: 0 })
      if (e.key === 'ArrowLeft') goTo(lightbox.index - 1)
      if (e.key === 'ArrowRight') goTo(lightbox.index + 1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lightbox, goTo])

  useEffect(() => {
    const cards = cardRefs.current
    if (!cards.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index)
            if (!isNaN(idx)) setActiveIndex(idx)
          }
        })
      },
      { threshold: 0.6 }
    )

    cards.forEach((el) => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="py-16 sm:py-20 lg:py-36 bg-[--color-bg] relative overflow-hidden section-gold">
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 20% 30%, rgba(201,169,110,0.02), transparent)' }} />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[--color-bg] to-transparent pointer-events-none" />
      <div className="absolute top-[30%] right-[5%] w-96 h-96 rounded-full animate-float-slow pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.02), transparent 60%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[--color-bg] to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-number">04 / GALLERY</span>
          <div className="gold-line mt-2" />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mt-6 sm:mt-8 mb-10 sm:mb-16">
          <h2 className="text-[26px] sm:text-[32px] lg:text-[44px] font-display font-black text-[--color-text] leading-[1.06]">
            Inside Our<span className="text-gradient-multi"> Chamber</span>
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[--color-text-muted] mt-1">A visual tour through our legal workspace.</p>
        </motion.div>

        {/* Vertical timeline bar */}
        <div className="hidden lg:block absolute left-[calc(50%-1px)] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[--color-accent]/15 via-[--color-teal]/10 via-[--color-purple]/10 to-transparent" />

        {images.map((img, i) => {
          const isLeft = i % 2 === 0
          return (
            <motion.div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              data-index={i}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-24 last:mb-0"
            >
              <div className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-14`}>
                {/* Image */}
                <div className={`w-full lg:w-[55%] ${isLeft ? 'lg:pr-0' : 'lg:pl-0'}`}>
                  <motion.button
                    onClick={() => openLightbox(i)}
                    className="group relative block w-full cursor-pointer text-left"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    aria-label={`View ${img.title}`}
                  >
                    <div className="relative overflow-hidden rounded-xl border border-[--color-border]">
                      <img
                        src={img.src}
                        alt={img.title}
                        className="w-full h-[240px] sm:h-[380px] lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[--color-bg]/80 via-transparent to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-400" />

                      <div className="absolute inset-0 opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px rgba(201,169,110,0.3)' }} />

                      <div className="absolute bottom-4 left-4 right-4 translate-y-0 lg:translate-y-3 lg:group-hover:translate-y-0 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-400">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[15px] sm:text-[16px] font-display font-bold text-white drop-shadow-sm">{img.title}</p>
                            <p className="text-[11px] text-[--color-accent] font-alt mt-0.5">{img.tag}</p>
                          </div>
                          <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center shrink-0">
                            <FiChevronRight className="text-white text-sm" />
                          </div>
                        </div>
                      </div>

                      <div className="absolute top-4 left-4 w-8 h-8 rounded-lg bg-black/30 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                        <span className="text-[11px] font-mono font-bold text-[--color-accent]">
                          {(i + 1).toString().padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                </div>

                {/* Text content on opposite side */}
                <div className={`w-full lg:w-[45%] ${isLeft ? 'lg:pl-4' : 'lg:pr-4'}`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="hidden lg:block text-[64px] font-display font-black text-[--color-accent]/10 leading-none select-none">
                        {(i + 1).toString().padStart(2, '0')}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-r from-[--color-accent]/20 to-transparent hidden lg:block" />
                    </div>
                    <h3 className="text-[18px] sm:text-[22px] font-display font-bold text-[--color-text] leading-snug mt-1 lg:mt-0 block lg:block">
                      {img.title}
                    </h3>
                    <p className="text-[12px] sm:text-[13px] text-[--color-text-muted] font-alt leading-relaxed block lg:block">
                      {img.tag}
                    </p>
                  </div>
                </div>
              </div>

              {/* Timeline dot */}
              <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className={`w-3 h-3 rounded-full border-2 transition-all duration-500 ${
                  activeIndex === i
                    ? 'border-[--color-accent] bg-[--color-accent] shadow-[0_0_12px_rgba(201,169,110,0.3)]'
                    : 'border-[--color-accent]/30 bg-[--color-bg-alt]'
                }`} />
              </div>
            </motion.div>
          )
        })}
      </div>

      <AnimatePresence>
        {lightbox.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[--color-bg]/98 flex items-center justify-center p-4"
            onClick={() => setLightbox({ open: false, index: 0 })}
          >
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(201,169,110,0.02), transparent 60%)' }} />

            <button
              onClick={() => setLightbox({ open: false, index: 0 })}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[--color-text-muted] hover:text-[--color-accent] transition-all z-10 bg-[--color-bg] border border-[--color-border] hover:border-[--color-accent]/30"
            >
              <FiX className="text-lg sm:text-xl" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goTo(lightbox.index - 1) }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[--color-text-muted] hover:text-[--color-accent] transition-all z-10 bg-[--color-bg] border border-[--color-border] hover:border-[--color-accent]/30"
            >
              <FiChevronLeft className="text-xl sm:text-2xl" />
            </button>

            <div onClick={(e) => e.stopPropagation()} className="max-w-6xl w-full max-h-[88vh] flex flex-col items-center">
              <motion.div
                key={lightbox.index}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={images[lightbox.index].src}
                  alt={images[lightbox.index].title}
                  className="max-h-[72vh] w-auto mx-auto rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-[--color-accent]/10"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-6 text-center"
              >
                <p className="text-[20px] font-display font-bold text-[--color-text]">{images[lightbox.index].title}</p>
                <p className="text-[13px] text-[--color-accent] font-alt mt-0.5">{images[lightbox.index].tag}</p>
                <div className="flex items-center justify-center gap-2 mt-4">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setLightbox(s => ({ ...s, index: i }))}
                      className={`rounded-full transition-all duration-300 ${
                        i === lightbox.index ? 'w-10 h-1.5 bg-[--color-accent]' : 'w-1.5 h-1.5 bg-[--color-accent]/20 hover:bg-[--color-accent]/40'
                      }`}
                      aria-label={`Image ${i + 1}`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); goTo(lightbox.index + 1) }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[--color-text-muted] hover:text-[--color-accent] transition-all z-10 bg-[--color-bg] border border-[--color-border] hover:border-[--color-accent]/30"
            >
              <FiChevronRight className="text-xl sm:text-2xl" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
