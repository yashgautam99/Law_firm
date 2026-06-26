import { useRef, useState } from 'react'

export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMove = (e) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * strength
    const y = (e.clientY - r.top - r.height / 2) * strength
    setPos({ x, y })
  }

  const onLeave = () => setPos({ x: 0, y: 0 })

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      data-hover
    >
      <div style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: 'transform 0.15s ease-out' }}>
        {children}
      </div>
    </div>
  )
}
