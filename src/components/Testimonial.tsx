import { Quotes } from '@phosphor-icons/react'
import { testimonial } from '../data/portfolio'

export function Testimonial() {
  return (
    <section
      aria-labelledby="testimonial-heading"
      className="on-dark pattern-grid-dark relative overflow-hidden border-b-4 border-ink bg-ink py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 h-44 w-44 rotate-12 border-4 border-ink bg-brand"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 left-10 hidden h-36 w-36 rounded-full border-4 border-ink bg-sky sm:block"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <h2 id="testimonial-heading" className="sr-only">
          What collaborators say
        </h2>
        <Quotes weight="fill" size={56} className="text-brand" aria-hidden="true" />
        <figure className="mt-6">
          <blockquote className="font-display text-2xl font-extrabold leading-snug tracking-tight text-paper sm:text-3xl lg:text-4xl">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center border-[3px] border-paper bg-brand font-display text-lg font-black text-ink"
            >
              {testimonial.initials}
            </span>
            <span>
              <span className="block font-display text-base font-extrabold uppercase tracking-wide text-lemon">
                {testimonial.name}
              </span>
              <span className="mt-1 block font-mono text-[11px] font-bold uppercase tracking-widest text-paper/70">
                {testimonial.title}
              </span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
