"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { FeaturedPassage } from "@/components/featured-passage"
import { WritingCard } from "@/components/writing-card"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ReadingHighlight } from "@/components/reading-highlight"
import { PoeticMoment } from "@/components/poetic-moment"
import { ReadingProgress } from "@/components/reading-progress"
import { CursorTrail } from "@/components/cursor-trail"
import { PullQuote } from "@/components/pull-quote"

export default function Home() {
  const writings = [
    {
      quote:
        "The saddest part about choosing silence is realizing that even after the anger fades, even though you want to explain what really hurts you, they still don't understand.",
      excerpt:
        "In the end, you're still the one who is wrong, because you didn't say the problem right away. They don't even try to listen, because in their eyes, you weren't right to begin with. And so, little by little, you stop speaking — not because you have nothing to say, but because the pain of being unheard hurts more than the silence itself.",
      date: "Recent",
      pinned: true,
    },
    {
      quote: "There's a kind of silence in people's eyes when they've been through too much.",
      excerpt:
        "And I notice it. I always notice it. Even if they're laughing. I may not always know the right words to say or how to comfort you the way you need, but I want you to know that I see you. I really see you.",
      date: "Recent",
    },
    {
      quote:
        "Most people dream of wealth in glitter and excess. My dream is simpler — to be rich enough to say, 'I've got this, don't worry,' without hesitation.",
      excerpt:
        "To have a home that feels like warmth itself, a fridge filled with comfort, and a plate of sweets always waiting to be shared. To be able to help a friend quietly, before they even find the words to ask. To send kindness in small packages when someone is too tired to reach for it. To buy every pencil from a child selling on the street, so they can rest early and smile. For me, true wealth isn't luxury. It's the freedom to give, to comfort, to transform ordinary days into extraordinary ones — not just for myself, but for those around me.",
      date: "Recent",
      size: "large" as const,
    },
    {
      quote: "You were never too sensitive. You just felt what others refused to carry.",
      excerpt:
        "The life in front of you is far more important than the life behind you. The wrong people always teach you the right life lessons.",
      date: "Recent",
    },
    {
      quote:
        "I'm almost never serious, and I'm always too serious. Too deep, too shallow. Too sensitive, too cold hearted.",
      excerpt:
        "I'm like a collection of paradoxes. You cannot make everyone think and feel as deeply as you do. This is your tragedy, because you understand them but they do not understand you.",
      date: "Recent",
    },
    {
      quote: "If we saw souls instead of bodies, our idea of beauty would be completely different.",
      excerpt:
        "Your healing is about you. It doesn't need a stamp of approval. Don't worry about how long it takes or how ugly it might seem. It is about you, and your wellbeing.",
      date: "Recent",
    },
    {
      quote:
        "It wouldn't be worth it if it was easy — but are the wildfires and thunderstorms worth the notion that there is something more?",
      excerpt:
        "Easy it wouldn't be worth it if it was easy, but are the wildfires and thunderstorms disseminate the land until we're left with nothing worth the notion that there is something more?",
      date: "Recent",
    },
    {
      quote: "I'm just an ordinary soul who lingers in words.",
      excerpt:
        "The life in front of you is far more important than the life behind you. If we saw souls instead of bodies, our idea of beauty would be completely different.",
      date: "Recent",
    },
  ]

  return (
    <main className="relative min-h-screen">
      <ReadingProgress />
      <CursorTrail />

      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <PoeticMoment />

      <section className="relative min-h-screen flex items-center justify-center grain-texture overflow-hidden">
        {/* Background gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/10 pointer-events-none" />

        {/* Decorative blur element */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        {/* Main hero content - centered container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20">
          <div className="flex flex-col items-start justify-center gap-8 md:gap-12">
            {/* Label */}
            <ScrollReveal delay={0}>
              <p className="text-sm md:text-base uppercase tracking-[0.3em] text-muted-foreground">A Digital Diary</p>
            </ScrollReveal>

            {/* Main title */}
            <ScrollReveal delay={100}>
              <h1 className="font-serif font-bold text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] text-balance first-letter:text-accent first-letter:text-[1.2em]">
                diaryyun
              </h1>
            </ScrollReveal>

            {/* Subtitle with accent border */}
            <ScrollReveal delay={200}>
              <div className="relative pl-8 md:pl-12 border-l-4 border-accent max-w-4xl">
                <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-pretty leading-relaxed">
                  {"I'm just an ordinary soul who lingers in words"}
                </p>
              </div>
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal delay={300}>
              <div className="max-w-2xl">
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  A collection of thoughts from someone who feels deeply, notices the unspoken, and finds beauty in
                  being misunderstood.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <FeaturedPassage />

      <section className="relative py-24 md:py-32 lg:py-40">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16 lg:gap-24 items-start">
            <ScrollReveal className="md:col-span-4">
              <h2 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl mb-6 first-letter:text-accent first-letter:text-[1.3em]">
                About the Writer
              </h2>
            </ScrollReveal>

            <div className="md:col-span-8 md:col-start-6 space-y-8">
              <ReadingHighlight>
                <div className="relative pl-6 border-l-2 border-accent/30">
                  <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                    {
                      "I'm almost never serious, and I'm always too serious. Too deep, too shallow. Too sensitive, too cold hearted."
                    }
                  </p>
                  <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                    {"I'm like a collection of paradoxes."}
                  </p>
                </div>
              </ReadingHighlight>

              <ReadingHighlight>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                    You cannot make everyone think and feel as deeply as you do. This is your tragedy, because you
                    understand them but they do not understand you.
                  </p>
                </div>
              </ReadingHighlight>

              <PullQuote text="There's a kind of silence in people's eyes when they've been through too much. And I notice it. I always notice it." />

              <ReadingHighlight>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                    The saddest part about choosing silence is realizing that even after the anger fades, they still{" "}
                    {"don't"} understand. And so, little by little, you stop speaking — not because you have nothing to
                    say, but because the pain of being unheard hurts more than the silence itself.
                  </p>
                </div>
              </ReadingHighlight>

              <ScrollReveal delay={200}>
                <div className="mt-12 p-8 bg-secondary/40 rounded-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
                  <p className="relative font-serif italic text-xl md:text-2xl text-pretty leading-relaxed first-letter:text-accent first-letter:text-[1.4em] first-letter:font-bold">
                    {"If we saw souls instead of bodies, our idea of beauty would be completely different."}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 lg:py-40 grain-texture">
        <div className="absolute inset-0 bg-secondary/30" />

        <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20">
          <ScrollReveal className="mb-16 md:mb-20 max-w-3xl">
            <h2 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-balance first-letter:text-accent first-letter:text-[1.2em]">
              Latest Writings
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Fragments of thought and feeling, captured in words
            </p>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto space-y-8 md:space-y-10">
            {writings.map((writing, index) => (
              <ScrollReveal key={index} delay={index * 50}>
                <WritingCard
                  quote={writing.quote}
                  excerpt={writing.excerpt}
                  date={writing.date}
                  size={writing.size}
                  pinned={writing.pinned}
                />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200} className="mt-16 md:mt-20 text-center">
            <a
              href="https://www.tumblr.com/diaryyun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg transition-all duration-200 hover:bg-primary/90 hover:gap-4"
            >
              Read more on Tumblr
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </ScrollReveal>
        </div>
      </section>

      <footer className="relative py-16 border-t border-border">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-muted-foreground">2026 diaryyun — An ordinary soul who lingers in words</p>
            <a
              href="https://www.tumblr.com/diaryyun"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
            >
              Follow on Tumblr
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
