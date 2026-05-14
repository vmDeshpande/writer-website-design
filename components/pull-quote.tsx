"use client"

interface PullQuoteProps {
  text: string
  author?: string
}

export function PullQuote({ text, author }: PullQuoteProps) {
  return (
    <aside className="relative my-12 md:my-16">
      <div className="relative max-w-3xl mx-auto">
        {/* Decorative elements */}
        <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />

        <blockquote className="relative pl-8 md:pl-12">
          <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl leading-relaxed text-pretty text-foreground/90 first-letter:text-accent first-letter:text-[1.3em] first-letter:font-bold">
            {text}
          </p>

          {author && (
            <footer className="mt-6 text-sm md:text-base text-muted-foreground tracking-wider">— {author}</footer>
          )}
        </blockquote>

        {/* Margin note effect */}
        <div className="hidden lg:block absolute -right-32 top-1/2 -translate-y-1/2 w-24">
          <div className="text-xs text-muted-foreground/60 italic rotate-3 text-center">A truth worth holding</div>
        </div>
      </div>
    </aside>
  )
}
