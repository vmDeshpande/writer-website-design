"use client"

import { useEffect, useState } from "react"

const poeticLines = [
  "I'm just an ordinary soul who lingers in words.",
  "You were never too sensitive. You just felt what others refused to carry.",
  "If we saw souls instead of bodies, our idea of beauty would be completely different.",
  "There's a kind of silence in people's eyes when they've been through too much.",
  "I'm like a collection of paradoxes.",
  "The pain of being unheard hurts more than the silence itself.",
  "You cannot make everyone think and feel as deeply as you do.",
]

export function PoeticMoment() {
  const [lineIndex, setLineIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * poeticLines.length)
    setLineIndex(randomIndex)

    setTimeout(() => {
      setIsVisible(true)
    }, 300)

    const interval = setInterval(() => {
      setIsVisible(false)

      setTimeout(() => {
        setLineIndex((prev) => (prev + 1) % poeticLines.length)
        setIsVisible(true)
      }, 600)
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 max-w-2xl w-[90%] pointer-events-none">
      <div
        className={`relative px-6 py-4 bg-background/80 backdrop-blur-sm border border-accent/20 rounded-lg shadow-lg transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <p className="font-serif italic text-sm md:text-base text-center text-foreground/80 text-pretty leading-relaxed">
          {poeticLines[lineIndex]}
        </p>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent/30 rounded-full animate-pulse" />
      </div>
    </div>
  )
}
