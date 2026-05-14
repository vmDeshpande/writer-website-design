"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface ReadingHighlightProps {
  children: React.ReactNode
  className?: string
}

export function ReadingHighlight({ children, className = "" }: ReadingHighlightProps) {
  const [isActive, setIsActive] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting && entry.intersectionRatio > 0.5)
      },
      {
        threshold: [0, 0.5, 1],
        rootMargin: "-20% 0px -20% 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isActive ? "opacity-100 scale-100" : "opacity-70 scale-[0.99]"
      } ${className}`}
    >
      {children}
    </div>
  )
}
