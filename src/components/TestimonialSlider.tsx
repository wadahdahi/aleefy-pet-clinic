import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { testimonials, type Testimonial } from '../data/testimonials'

const AUTOPLAY_MS = 6000

export default function TestimonialSlider({ items = testimonials }: { items?: Testimonial[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = items.length

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, count])

  const step = (delta: number) => setActive((i) => (i + delta + count) % count)

  return (
    <div
      className="relative mx-auto max-w-3xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="What pet parents say"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-card border border-line bg-surface p-8 shadow-soft md:p-12">
        <Quote className="absolute right-6 top-6 h-12 w-12 text-sunny-100" aria-hidden="true" />
        <div className="min-h-[11rem] md:min-h-[9rem]">
          {items.map((t, i) => (
            <figure
              key={t.name}
              className={`transition-opacity duration-500 ${i === active ? 'opacity-100' : 'pointer-events-none absolute inset-x-8 top-8 opacity-0 md:inset-x-12 md:top-12'}`}
              aria-hidden={i !== active}
            >
              <div className="mb-4 flex gap-0.5 text-sunny-400" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-lg font-semibold leading-relaxed md:text-xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm text-ink-soft">
                <span className="font-bold text-ink">{t.name}</span> · {t.pet}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          onClick={() => step(-1)}
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-accent"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`h-2.5 rounded-full transition-all ${i === active ? 'w-6 bg-primary' : 'w-2.5 bg-cream-300 hover:bg-cream-200'}`}
              aria-label={`Show testimonial ${i + 1} of ${count}`}
              aria-current={i === active}
            />
          ))}
        </div>
        <button
          onClick={() => step(1)}
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-accent"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
