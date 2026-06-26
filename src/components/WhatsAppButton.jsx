import { useState, useEffect } from 'react'
import { FaWhatsapp } from 'react-icons/fa6'

const phone = '919205273065'
const message = 'Hello! I need legal consultation regarding'

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)
  const [tooltip, setTooltip] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  return (
    <div className={`fixed bottom-[88px] right-6 z-[9999] transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="relative">
        {tooltip && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-2.5 rounded-xl text-[11px] font-alt font-medium whitespace-nowrap shadow-lg" style={{ background: 'var(--color-bg-card)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}>
            Chat on WhatsApp
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45" style={{ background: 'var(--color-bg-card)', borderRight: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }} />
          </div>
        )}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setTooltip(true)}
          onMouseLeave={() => setTooltip(false)}
          className="relative flex items-center justify-center w-11 h-11 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp className="text-white text-xl" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[--color-bg] animate-pulse" />
        </a>
      </div>
    </div>
  )
}
