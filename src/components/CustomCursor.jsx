import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    const onOver = (e) => {
      const t = e.target.closest('a, button, input, select, textarea, [data-hover]')
      setHovering(!!t)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      <div
        className="fixed pointer-events-none z-[9999] transition-[width,height,opacity] duration-200"
        style={{
          left: pos.x - 4, top: pos.y - 4,
          width: hovering ? 28 : 8,
          height: hovering ? 28 : 8,
          borderRadius: '50%',
          background: 'rgba(201, 169, 110, 0.6)',
          boxShadow: '0 0 12px rgba(201, 169, 110, 0.15)',
        }}
      />
      <div
        className="fixed pointer-events-none z-[9998] rounded-full border transition-all duration-150"
        style={{
          left: pos.x - 20, top: pos.y - 20,
          width: 40, height: 40,
          borderColor: hovering ? 'rgba(201,169,110,0.5)' : 'rgba(201,169,110,0.15)',
          background: hovering ? 'rgba(201,169,110,0.04)' : 'transparent',
          transform: hovering ? 'scale(1.5)' : 'scale(1)',
        }}
      />
    </>
  )
}
