import { useRef, useState } from 'react'

export default function TiltCard({ children, className = '', tiltAmount = 8, light = true }) {
  const ref = useRef(null)
  const [rot, setRot] = useState({ x: 0, y: 0 })
  const [glow, setGlow] = useState({ x: 50, y: 50 })

  const onMove = (e) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    setRot({ x: (y - 0.5) * -tiltAmount, y: (x - 0.5) * tiltAmount })
    setGlow({ x: x * 100, y: y * 100 })
  }

  const onLeave = () => { setRot({ x: 0, y: 0 }); setGlow({ x: 50, y: 50 }) }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`perspective-1000 ${className}`}
      data-hover
    >
      <div
        className="relative preserve-3d"
        style={{
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        {light && (
          <div
            className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(201,169,110,0.06), transparent 60%)`,
            }}
          />
        )}
        {children}
      </div>
    </div>
  )
}
