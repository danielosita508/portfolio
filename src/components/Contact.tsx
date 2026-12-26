import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from '@phosphor-icons/react'
import { nextSteps, profile } from '../data/portfolio'
import { SectionLabel } from './SectionLabel'

const numberColors = ['bg-lemon', 'bg-sky', 'bg-brand']
const socialIcons = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
  x: XLogo,
} as const

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current)
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pattern-grid relative overflow-hidden border-b-4 border-ink bg-brand"
    >
      <div
        aria-hidden="true"
        className="absolute -right-14 -top-14 h-44 w-44 rotate-12 border-4 border-ink bg-lemon"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-12 h-44 w-44 rounded-full border-4 border-ink bg-ink"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="lg:col-span-7">
          <SectionLabel index="04" title="Contact" swatch="bg-paper" />

          <h2
            id="contact-heading"
            className="mt-6 font-display text-[clamp(2.5rem,6.2vw,4.75rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-ink"
          >
            Got a project?
            <br />
            Let's make it{' '}
            <span className="inline-block -rotate-1 border-4 border-ink bg-ink px-3 pb-1 text-lemon shadow-brutal-paper">
              ship.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-lg font-medium leading-8 text-ink">
            I'm currently taking on freelance projects and open to full-time roles starting Q1 2027. Tell
            me what you're building — I usually reply within 24 hours.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}?subject=Project%20inquiry`}
              className="inline-flex items-center justify-center gap-2 border-[3px] border-ink bg-ink px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-paper shadow-brutal transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-lemon hover:text-ink hover:shadow-brutal-lg active:translate-x-0 active:translate-y-0 active:shadow-brutal-sm"
            >
              <EnvelopeSimple weight="bold" size={18} aria-hidden="true" />
              Say hello
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center justify-center gap-2 border-[3px] border-ink bg-paper px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-ink shadow-brutal transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-brutal-lg active:translate-x-0 active:translate-y-0 active:shadow-brutal-sm"
            >
              {copied ? (
                <Check weight="bold" size={18} aria-hidden="true" />
              ) : (
                <Copy weight="bold" size={18} aria-hidden="true" />
              )}
              {copied ? 'Copied!' : 'Copy email'}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <p className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-ink">
            Or email directly:{' '}
            <a
              href={`mailto:${profile.email}`}
              className="underline decoration-[3px] underline-offset-4 hover:bg-lemon"
            >
              {profile.email}
            </a>
          </p>

          <ul className="mt-8 flex flex-wrap items-center gap-3" aria-label="Social profiles">
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.icon]
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition-colors duration-150 hover:bg-lemon"
                  >
                    <Icon weight="bold" size={16} aria-hidden="true" />
                    <span className="sr-only">
                      {profile.name} on {social.label}:{' '}
                    </span>
                    {social.handle}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRight weight="bold" size={13} aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="border-4 border-ink bg-paper p-6 shadow-brutal sm:p-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-berry">
              What happens next
            </p>
            <ol className="mt-6 space-y-6">
              {nextSteps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 shrink-0 items-center justify-center border-[3px] border-ink font-display text-lg font-black text-ink shadow-brutal-sm ${numberColors[index]}`}
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-black uppercase leading-none tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-plum">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-7 border-t-[3px] border-ink/15 pt-5">
              <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-ink">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 animate-pulse rounded-full border border-ink bg-lime"
                />
                Usually replies within 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
