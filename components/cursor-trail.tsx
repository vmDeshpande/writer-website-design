"use client"

import { useEffect, useState } from "react"

interface TrailPoint {
  x: number
  y: number
  id: number
}

export function CursorTrail() {
  const [trail, setTrail] = useState<TrailPoint[]>([])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let animationFrame: number
    let lastTime = Date.now()

    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now()
      // Throttle to every 50ms for performance
      if (currentTime - lastTime < 50) return

      lastTime = currentTime
      setIsVisible(true)

      setTrail((prev) => {
        const newPoint = { x: e.clientX, y: e.clientY, id: Date.now() }
        const updated = [newPoint, ...prev.slice(0, 8)] // Keep only 8 points
        return updated
      })
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
      setTrail([])
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 hidden md:block" aria-hidden="true">
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="absolute w-2 h-2 rounded-full bg-accent/20 transition-all duration-300"
          style={{
            left: point.x - 4,
            top: point.y - 4,
            opacity: 1 - index * 0.12,
            scale: 1 - index * 0.1,
          }}
        />
      ))}
    </div>
  )
}
