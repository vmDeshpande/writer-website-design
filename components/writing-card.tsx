"use client"

import { useState } from "react"

interface WritingCardProps {
  quote: string
  excerpt: string
  date?: string
  size?: "default" | "large"
  pinned?: boolean
}

export function WritingCard({ quote, excerpt, date, size = "default", pinned = false }: WritingCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <article
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`relative overflow-hidden rounded-lg border transition-all duration-300 ${
          size === "large" ? "p-8 md:p-10 lg:p-12" : "p-6 md:p-8"
        } ${
          pinned
            ? "bg-accent/10 border-accent/40 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/5"
            : "bg-card border-border hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
        }`}
      >
        <div
          className={`absolute left-0 top-0 w-1 h-full transition-all duration-300 ${
            pinned
              ? "bg-accent/50 group-hover:bg-accent group-hover:w-1.5"
              : "bg-accent/30 group-hover:bg-accent/60 group-hover:w-1.5"
          }`}
        />

        {pinned && (
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/20 text-accent text-xs font-medium uppercase tracking-wider">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Featured
            </span>
          </div>
        )}

        {date && (
          <div className="mb-4">
            <span className="text-xs tracking-wider text-muted-foreground uppercase font-mono">{date}</span>
          </div>
        )}

        <div className="relative pl-8 md:pl-10 mb-6">
          <span
            className="absolute left-0 top-0 text-5xl md:text-6xl font-serif text-accent/25 leading-none select-none pointer-events-none"
            style={{
              transform: "translateY(-0.125em)",
              lineHeight: 1,
              fontFamily: "Georgia, serif",
            }}
            aria-hidden="true"
          >
            "
          </span>
          <p
            className={`relative font-serif italic ${
              size === "large" ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
            } text-pretty leading-relaxed ${pinned ? "text-foreground" : "text-card-foreground"} transition-transform duration-300 ${
              isHovered ? "scale-[1.01]" : ""
            }`}
          >
            {quote}
          </p>
        </div>

        <p
          className={`text-muted-foreground leading-relaxed ${
            size === "large" ? "text-base md:text-lg" : "text-sm md:text-base"
          } transition-all duration-200`}
        >
          {excerpt}
        </p>

        <div
          className={`mt-8 h-px transition-all duration-500 ease-out ${
            pinned
              ? "w-16 bg-accent group-hover:w-32 group-hover:bg-accent/80"
              : "w-12 bg-accent/60 group-hover:w-24 group-hover:bg-accent"
          }`}
        />
      </div>
    </article>
  )
}
