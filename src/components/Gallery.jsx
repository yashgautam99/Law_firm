import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi'
import img1 from '../assets/office1.jpeg'
import img2 from '../assets/office2.jpeg'
import img3 from '../assets/office3.jpeg'
import img4 from '../assets/office4.png'
import img5 from '../assets/office5.png'

const images = [
  { src: img1, title: 'Reception Area' },
  { src: img2, title: 'Conference Room' },
  { src: img3, title: 'Consultation Room' },
  { src: img4, title: 'Law Library' },
  { src: img5, title: 'Main Office' },
]

// Masonry-like layout sizes
const gridSizes = [
  'col-span-2 row-span-2',  // large
  'col-span-1 row-span-1',  // small
  'col-span-1 row-span-1',  // small
  'col-span-1 row-span-2',  // tall
  'col-span-1 row-span-1',  // small
]

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index) => { setCurrentIndex(index); setLightboxOpen(true) }
  const closeLightbox = () => setLightboxOpen(false)
  const goTo = useCallback((index) => setCurrentIndex((index + images.length) % images.length), [])

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape')      closeLightbox()
      if (e.key === 'ArrowLeft')   goTo(currentIndex - 1)
      if (e.key === 'ArrowRight')  goTo(currentIndex + 1)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', handleKey); document.body.style.overflow = '' }
  }, [lightboxOpen, currentIndex, goTo])

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[--color-void] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[--color-gold]/15 to-transparent" />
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
          className="text-center mb-14"
        >
          <div className="section-label mx-auto mb-4">Our Gallery</div>
          <h2 className="text-[32px] lg:text-[44px] font-display font-black text-[--color-ice] leading-tight">
            A Glimpse into Our <span className="text-gold-gradient">Chamber</span>
          </h2>
          <p className="text-[--color-steel] mt-3 font-body text-[15px] max-w-lg mx-auto">
            A look at our modern office space where legal excellence is crafted every day.
          </p>
        </motion.div>

        {/* Grid — masonry style */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              viewport={{ once: true }}
              onClick={() => openLightbox(i)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer bg-[--color-charcoal] ${
                i === 0 ? 'col-span-2 row-span-2' :
                i === 3 ? 'row-span-2' :
                ''
              }`}
              role="button"
              tabIndex={0}
              aria-label={`View ${img.title}`}
              onKeyDown={(e) => { if (e.key === 'Enter') openLightbox(i) }}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[--color-void]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              {/* Hover UI */}
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                <p className="text-[--color-ice] text-sm font-semibold font-display">{img.title}</p>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-xl bg-[--color-void]/60 backdrop-blur-md border border-[#f95d9b]/[0.12] flex items-center justify-center text-[--color-gold] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FiMaximize2 className="text-xs" />
              </div>
              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: 'radial-gradient(circle at top left, rgba(249,93,155,0.3), transparent 70%)' }} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[--color-void]/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-label="Image lightbox"
            aria-modal="true"
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 rounded-2xl glass flex items-center justify-center text-[--color-silver] hover:text-[--color-gold] hover:border-[--color-gold]/30 transition-all z-10"
              aria-label="Close lightbox"
            >
              <FiX className="text-xl" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); goTo(currentIndex - 1) }}
              className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl glass flex items-center justify-center text-[--color-silver] hover:text-[--color-gold] transition-all z-10"
              aria-label="Previous image"
            >
              <FiChevronLeft className="text-2xl" />
            </button>

            {/* Image */}
            <div onClick={(e) => e.stopPropagation()} className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
              <motion.img
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={images[currentIndex].src}
                alt={images[currentIndex].title}
                className="max-h-[75vh] w-auto mx-auto rounded-2xl shadow-2xl ring-1 ring-[--color-gold]/20"
              />
              <div className="mt-4 text-center">
                <p className="text-[--color-silver] text-sm font-semibold font-display">{images[currentIndex].title}</p>
                <p className="text-[--color-muted] text-xs mt-1">{currentIndex + 1} / {images.length}</p>
              </div>
              {/* Dots */}
              <div className="flex gap-2 mt-4">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Go to image ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      i === currentIndex ? 'w-6 h-2 bg-[--color-gold]' : 'w-2 h-2 bg-[#f95d9b]/[0.20] hover:bg-[--color-gold]/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); goTo(currentIndex + 1) }}
              className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl glass flex items-center justify-center text-[--color-silver] hover:text-[--color-gold] transition-all z-10"
              aria-label="Next image"
            >
              <FiChevronRight className="text-2xl" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
