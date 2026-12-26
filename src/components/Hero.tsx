import { ArrowDown, ArrowUpRight, Asterisk, Star } from '@phosphor-icons/react'
import { profile, techStack } from '../data/portfolio'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pattern-grid relative overflow-x-clip border-b-4 border-ink bg-paper"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 border-[3px] border-ink bg-lemon px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-ink shadow-brutal-sm">
            <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ink" />
            </span>
            {profile.availability}
          </p>

          <h1
            id="hero-heading"
            className="mt-8 font-display text-[clamp(2.35rem,11vw,5rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-ink lg:text-[clamp(2.75rem,7.4vw,5.75rem)]"
          >
            <span className="relative inline-block">
              I build
              <Asterisk
                weight="bold"
                aria-hidden="true"
                className="spin-slow absolute -right-9 -top-3 hidden h-9 w-9 text-brand sm:block"
              />
            </span>
            <span className="block">software</span>
            <span className="mt-3 inline-block -rotate-[1.5deg] whitespace-nowrap border-4 border-ink bg-ink px-3 pb-2 pt-1 text-lemon shadow-brutal-brand sm:mt-4 sm:px-4">
              that ships.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-plum sm:text-xl sm:leading-9">
            Hey, I'm <strong className="font-bold text-ink">Jordan</strong> — a full-stack developer turning fuzzy
            ideas into fast, accessible web products. I sweat the architecture{' '}
            <em className="font-semibold not-italic text-ink">and</em> the pixels.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-ink bg-brand px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-ink shadow-brutal transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-lemon hover:shadow-brutal-lg active:translate-x-0 active:translate-y-0 active:shadow-brutal-sm sm:w-auto"
            >
              See my work
              <ArrowDown weight="bold" size={18} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-ink bg-paper px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-ink shadow-brutal transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-white hover:shadow-brutal-lg active:translate-x-0 active:translate-y-0 active:shadow-brutal-sm sm:w-auto"
            >
              Get in touch
              <ArrowUpRight weight="bold" size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-2 border-t-[3px] border-ink/15 pt-5">
            <span className="mr-1 font-mono text-[11px] font-bold uppercase tracking-widest text-berry">
              Daily drivers
            </span>
            {techStack.map((item) => (
              <span
                key={item}
                className="border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-ink"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={150}>
            <div className="relative mx-auto w-full max-w-md pt-6 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -left-8 -top-4 hidden h-20 w-20 rotate-12 border-4 border-ink bg-lemon sm:block"
              />

              <div
                aria-hidden="true"
                className="absolute -right-5 -top-8 z-20 h-24 w-24 sm:-right-7 sm:h-28 sm:w-28"
              >
                <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
                  <defs>
                    <path id="badge-arc" d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
                  </defs>
                  <circle cx="50" cy="50" r="48" fill="#EC4899" stroke="#240A1E" strokeWidth="4" />
                  <text
                    fill="#240A1E"
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '9.6px',
                      fontWeight: 700,
                      letterSpacing: '0.16em',
                    }}
                  >
                    <textPath href="#badge-arc" startOffset="0">
                      OPEN TO WORK • OPEN TO WORK •
                    </textPath>
                  </text>
                </svg>
                <Star
                  weight="fill"
                  size={28}
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-ink"
                />
              </div>

              <div className="relative rotate-[1.5deg] border-4 border-ink bg-ink shadow-brutal-lg">
                <div className="flex items-center justify-between gap-3 border-b-4 border-ink bg-brand px-4 py-2.5 text-ink">
                  <div aria-hidden="true" className="flex gap-1.5">
                    <span className="h-3 w-3 border-2 border-ink bg-lemon" />
                    <span className="h-3 w-3 border-2 border-ink bg-paper" />
                    <span className="h-3 w-3 border-2 border-ink bg-sky" />
                  </div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest">ship.ts</span>
                  <span aria-hidden="true" className="h-3 w-10" />
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-6 text-paper sm:p-6 sm:text-[13px]">
                  <code>
                    <span className="text-pink-400">const</span> <span className="text-lemon">jordan</span>{' '}
                    <span className="text-sky-300">=</span> <span className="text-paper/60">{'{'}</span>
                    {'\n'}
                    {'  '}
                    <span className="text-sky-300">role</span>
                    <span className="text-paper/60">:</span> <span className="text-lime-300">"Full-stack developer"</span>
                    <span className="text-paper/60">,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-sky-300">stack</span>
                    <span className="text-paper/60">: [</span>
                    {'\n'}
                    {'    '}
                    <span className="text-lime-300">"TypeScript"</span>
                    <span className="text-paper/60">,</span>
                    {'\n'}
                    {'    '}
                    <span className="text-lime-300">"React"</span>
                    <span className="text-paper/60">,</span>
                    {'\n'}
                    {'    '}
                    <span className="text-lime-300">"Node"</span>
                    <span className="text-paper/60">,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-paper/60">],</span>
                    {'\n'}
                    {'  '}
                    <span className="text-sky-300">ships</span>
                    <span className="text-paper/60">:</span> <span className="text-pink-400">true</span>
                    <span className="text-paper/60">,</span>
                    {'\n'}
                    {'  '}
                    <span className="text-sky-300">coffee</span>
                    <span className="text-paper/60">:</span> <span className="text-tangerine">Infinity</span>
                    <span className="text-paper/60">,</span>
                    {'\n'}
                    <span className="text-paper/60">{'};'}</span>
                    {'\n\n'}
                    <span className="text-pink-400">export default</span> <span className="text-lemon">jordan</span>
                    <span className="text-paper/60">;</span>
                    <span aria-hidden="true" className="caret ml-1.5 inline-block h-4 w-2 translate-y-0.5 bg-lemon" />
                  </code>
                </pre>
              </div>

              <div className="relative z-10 -mt-4 grid grid-cols-2 gap-3 px-2 sm:gap-4 sm:px-4">
                <div className="-rotate-2 border-4 border-ink bg-lemon px-4 py-3 shadow-brutal sm:px-5">
                  <p className="font-display text-4xl font-black leading-none text-ink sm:text-5xl">6+</p>
                  <p className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
                    Years shipping
                  </p>
                </div>
                <div className="rotate-2 border-4 border-ink bg-sky px-4 py-3 shadow-brutal sm:px-5">
                  <p className="font-display text-4xl font-black leading-none text-ink sm:text-5xl">20+</p>
                  <p className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
                    Products launched
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
