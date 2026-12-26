import {
  Briefcase,
  Cloud,
  Code,
  Database,
  MapPin,
  PaintBrush,
  Sparkle,
} from '@phosphor-icons/react'
import { currentFacts, skillGroups } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const skillIcons = {
  code: Code,
  db: Database,
  cloud: Cloud,
  craft: PaintBrush,
} as const

const factIcons = {
  briefcase: Briefcase,
  pin: MapPin,
  sparkle: Sparkle,
} as const

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b-4 border-ink bg-mist">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <SectionLabel index="02" title="About me" swatch="bg-sky" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="about-heading"
              className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
            >
              Engineer by trade.
              <br />
              <span className="box-decoration-clone bg-lemon px-1.5">Tinkerer</span> by default.
            </h2>

            <p className="mt-6 text-lg leading-8 text-plum">
              I'm a full-stack developer with six years of experience turning ambiguous product ideas
              into shipped, reliable software. I started in a design studio, fell for the web, and never
              looked back.
            </p>
            <p className="mt-4 text-base leading-7 text-plum">
              These days I lead frontend architecture at Northstar Labs, working across React,
              TypeScript, and Node to build tools that feel fast and obvious. I care about accessibility,
              honest interfaces, and leaving codebases better than I found them.
            </p>

            <div className="mt-8 border-4 border-ink bg-paper p-6 shadow-brutal">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-berry">
                Currently
              </h3>
              <ul className="mt-4 space-y-3.5">
                {currentFacts.map((fact) => {
                  const Icon = factIcons[fact.icon]
                  return (
                    <li key={fact.text} className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink bg-lemon text-ink">
                        <Icon weight="bold" size={16} aria-hidden="true" />
                      </span>
                      <span className="pt-1 text-sm font-semibold leading-5 text-ink">{fact.text}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            <p className="mt-6 text-base leading-7 text-plum">
              Off the clock you'll find me bouldering, tinkering with synths, or mentoring at local hack
              nights.
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-black uppercase tracking-tight text-ink">
              What I work with
            </h3>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {skillGroups.map((group, index) => {
                const Icon = skillIcons[group.icon]
                return (
                  <Reveal key={group.title} delay={index * 70} className="h-full">
                    <article
                      className={`flex h-full flex-col border-4 border-ink p-6 shadow-brutal ${group.colorClass}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-ink bg-paper text-ink">
                          <Icon weight="bold" size={22} aria-hidden="true" />
                        </span>
                        <h4 className="font-display text-2xl font-black uppercase leading-none tracking-tight text-ink">
                          {group.title}
                        </h4>
                      </div>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-ink"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                )
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-4 border-ink bg-ink p-5 text-paper shadow-brutal sm:flex-row sm:items-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-paper bg-brand text-ink">
                <Sparkle weight="fill" size={20} aria-hidden="true" />
              </span>
              <p className="font-mono text-xs font-bold uppercase leading-5 tracking-wider text-paper">
                Currently learning:{' '}
                <span className="text-lemon">Rust, local-first sync, and how to make a perfect espresso.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
