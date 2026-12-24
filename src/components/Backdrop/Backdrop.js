import React, { useEffect, useRef } from 'react'
import './Backdrop.css'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Slow-drifting points that link up when they pass near each other.
const Network = () => {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let points = []
    let frame = 0
    const size = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * scale
      canvas.height = window.innerHeight * scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      const count = Math.min(150, Math.round((window.innerWidth * window.innerHeight) / 10500))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        dx: (Math.random() - 0.5) * 0.22,
        dy: (Math.random() - 0.5) * 0.22,
      }))
    }
    const draw = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const ink = getComputedStyle(canvas).color
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = ink
      ctx.fillStyle = ink
      points.forEach((p, i) => {
        p.x = (p.x + p.dx + w) % w
        p.y = (p.y + p.dy + h) % h
        for (let j = i + 1; j < points.length; j += 1) {
          const gap = Math.hypot(p.x - points[j].x, p.y - points[j].y)
          if (gap < 150) {
            ctx.globalAlpha = (1 - gap / 150) * 0.36
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(points[j].x, points[j].y)
            ctx.stroke()
          }
        }
        ctx.globalAlpha = 0.6
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.7, 0, 7)
        ctx.fill()
      })
      if (!still()) frame = requestAnimationFrame(draw)
    }
    const resize = () => {
      cancelAnimationFrame(frame)
      size()
      draw()
    }
    resize()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} />
}

const Backdrop = () => (
  <div className="backdrop" aria-hidden="true">
    <Network />
  </div>
)

export default Backdrop
