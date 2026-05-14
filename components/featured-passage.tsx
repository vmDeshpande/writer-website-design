"use client"

export function FeaturedPassage() {
  return (
    <section className="relative py-24 md:py-32 lg:py-40">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Divider line above */}
          <div className="w-24 h-px bg-accent/40 mx-auto mb-12" />

          <blockquote className="font-serif italic text-3xl md:text-4xl lg:text-5xl leading-relaxed text-pretty text-foreground/90">
            Most people dream of wealth in glitter and excess. My dream is to have a home that feels like warmth itself,
            a fridge filled with comfort, and a plate of sweets always waiting to be shared. For me, true wealth isn't
            luxury. It's the freedom to give, to comfort, to transform ordinary days into extraordinary ones.
          </blockquote>

          {/* Divider line below */}
          <div className="w-24 h-px bg-accent/40 mx-auto mt-12" />
        </div>
      </div>
    </section>
  )
}
