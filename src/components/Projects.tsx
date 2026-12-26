import { useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle,
  GithubLogo,
  Sparkle,
  Terminal,
} from '@phosphor-icons/react'
import { projects, type Project, type ProjectCategory } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

type Filter = 'All' | ProjectCategory

const filters: Filter[] = ['All', 'SaaS', 'Open Source', 'Dev Tools']

const barHeights = [42, 68, 55, 82, 64, 95, 76, 100]
const barColors = ['bg-brand', 'bg-sky', 'bg-lemon', 'bg-lime']

function NimbusArt() {
  return (
    <div className="rotate-[-2deg] border-4 border-ink bg-paper shadow-brutal">
      <div className="flex items-center gap-2 border-b-4 border-ink bg-white px-3.5 py-2.5">
        <span className="flex h-6 w-6 items-center justify-center border-2 border-ink bg-ink">
          <Sparkle weight="fill" size={13} className="text-lemon" />
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
          nimbus / summary
        </span>
      </div>
      <div className="space-y-3 p-4">
        <p className="font-display text-base font-black uppercase leading-tight text-ink">
          Q3 kickoff — action items
        </p>
        <div className="space-y-2">
          <div className="h-2.5 w-full border-2 border-ink bg-ink/10" />
          <div className="h-2.5 w-4/5 border-2 border-ink bg-ink/10" />
          <div className="h-2.5 w-3/5 border-2 border-ink bg-ink/10" />
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="border-2 border-ink bg-lemon px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
            3 action items
          </span>
          <span className="flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
            <CheckCircle weight="fill" size={14} className="text-ink" />
            sent to slack
          </span>
        </div>
      </div>
    </div>
  )
}

function PulseArt() {
  return (
    <div className="rotate-[1.5deg] border-4 border-ink bg-paper p-4 shadow-brutal">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-berry">Live visitors</p>
          <p className="mt-1 font-display text-4xl font-black leading-none text-ink">2,481</p>
        </div>
        <span className="inline-flex items-center gap-0.5 border-2 border-ink bg-lime px-2 py-1 font-mono text-[10px] font-bold text-ink">
          <ArrowUp weight="bold" size={12} />
          18%
        </span>
      </div>
      <div className="mt-5 flex h-24 items-end gap-1.5 border-b-2 border-ink">
        {barHeights.map((height, index) => (
          <div
            key={index}
            style={{ height: `${height}%` }}
            className={`flex-1 border-2 border-b-0 border-ink ${barColors[index % barColors.length]}`}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9px] font-bold uppercase text-plum">
        <span>Mon</span>
        <span>Sun</span>
      </div>
    </div>
  )
}

function GitFitArt() {
  return (
    <div className="rotate-[-1.5deg] border-4 border-ink bg-ink shadow-brutal">
      <div className="flex items-center gap-2 border-b-2 border-paper/20 px-4 py-2.5">
        <Terminal weight="bold" size={14} className="text-lemon" />
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-paper">
          gitfit report
        </span>
      </div>
      <div className="space-y-2.5 p-4 font-mono text-[11px] font-bold text-paper">
        <p className="flex items-center gap-2">
          <CheckCircle weight="fill" size={15} className="shrink-0 text-lime" />
          42 commits <span className="text-paper/50">this week</span>
        </p>
        <p className="flex items-center gap-2">
          <CheckCircle weight="fill" size={15} className="shrink-0 text-lime" />
          18-day streak <span className="text-paper/50">alive</span>
        </p>
        <p className="flex items-center gap-2">
          <CheckCircle weight="fill" size={15} className="shrink-0 text-lime" />
          Reviewed 9 PRs
        </p>
        <div className="mt-1 flex items-center justify-between border-2 border-paper/30 bg-paper/10 px-3 py-2">
          <span className="text-paper/60">GRADE</span>
          <span className="font-display text-xl font-black leading-none text-lemon">A+</span>
        </div>
      </div>
    </div>
  )
}

function TempoArt() {
  return (
    <div className="rotate-[1deg] border-4 border-ink bg-paper p-4 shadow-brutal">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-berry">
          Focus · 3 of 4
        </span>
        <span className="border-2 border-ink bg-brand px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-ink">
          deep work
        </span>
      </div>
      <div className="mt-4 flex items-center justify-center">
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-4 border-ink bg-white">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#F1EEF5" strokeWidth="8" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#EC4899"
              strokeWidth="8"
              strokeDasharray="263.9"
              strokeDashoffset="66"
            />
          </svg>
          <span className="font-display text-3xl font-black tracking-tight text-ink">18:42</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <span className="border-2 border-ink bg-ink px-3 py-2 text-center font-mono text-[10px] font-bold uppercase text-lemon">
          Pause
        </span>
        <span className="border-2 border-ink bg-lemon px-3 py-2 text-center font-mono text-[10px] font-bold uppercase text-ink">
          Skip
        </span>
      </div>
    </div>
  )
}

function renderArt(variant: ArtVariantLocal) {
  switch (variant) {
    case 'nimbus':
      return <NimbusArt />
    case 'pulse':
      return <PulseArt />
    case 'gitfit':
      return <GitFitArt />
    case 'tempo':
      return <TempoArt />
  }
}

type ArtVariantLocal = Project['art']

function ProjectArt({ project }: { project: Project }) {
  const featured = Boolean(project.featured)

  return (
    <div
      aria-hidden="true"
      className={`pattern-dots relative flex min-h-[260px] items-center justify-center overflow-hidden p-6 sm:p-8 ${project.coverClass} ${
        featured ? 'lg:min-h-[420px]' : ''
      }`}
    >
      <span className="pointer-events-none absolute -bottom-7 -right-2 select-none font-display text-[9rem] font-black leading-none text-ink/10">
        {project.number}
      </span>
      <div className="relative w-full max-w-[300px]">{renderArt(project.art)}</div>
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const visibleProjects =
    filter === 'All' ? projects : projects.filter((project) => project.categories.includes(filter))

  return (
    <section id="work" aria-labelledby="work-heading" className="border-b-4 border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="01" title="Selected work" swatch="bg-brand" />
            <h2
              id="work-heading"
              className="mt-5 max-w-2xl font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              Recent builds &amp; experiments.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-plum lg:text-right">
            A few projects I'm proud of — from production SaaS to open-source tools. Every one shipped,
            measured, and still in use.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2.5">
            {filters.map((item) => {
              const isActive = filter === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(item)}
                  className={`cursor-pointer border-[3px] border-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-[transform,box-shadow,background-color] duration-150 ${
                    isActive
                      ? 'bg-ink text-lemon shadow-brutal-sm'
                      : 'bg-paper text-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-lemon hover:shadow-brutal-sm'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
          <p
            role="status"
            className="ml-auto font-mono text-[11px] font-bold uppercase tracking-widest text-plum"
          >
            {visibleProjects.length} of {projects.length} projects
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:gap-8 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 2) * 80}
              className={`h-full ${project.featured ? 'md:col-span-2' : ''}`}
            >
              <article
                className={`group flex h-full flex-col border-4 border-ink bg-white shadow-brutal transition-[transform,box-shadow] duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg ${
                  project.featured ? 'lg:grid lg:grid-cols-2' : ''
                }`}
              >
                <ProjectArt project={project} />

                <div
                  className={`flex flex-1 flex-col p-6 sm:p-7 ${
                    project.featured
                      ? 'border-t-4 border-ink lg:border-l-4 lg:border-t-0'
                      : 'border-t-4 border-ink'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] font-bold uppercase tracking-widest text-plum">
                    <span>{project.categories.join(' · ')}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-black uppercase leading-none tracking-tight text-ink sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-wider text-berry">
                    {project.role}
                  </p>
                  <p className="mt-4 text-[15px] leading-7 text-plum">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-2xl font-black leading-none text-ink">
                          {metric.value}
                        </p>
                        <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-plum">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="border-2 border-ink bg-paper px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-ink"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center gap-3 border-t-2 border-ink/15 pt-5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-ink px-3.5 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-lemon transition-colors duration-150 hover:bg-brand hover:text-ink"
                      >
                        Live site
                        <ArrowUpRight weight="bold" size={15} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-white px-3.5 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-ink transition-colors duration-150 hover:bg-lemon"
                      >
                        <GithubLogo weight="bold" size={15} aria-hidden="true" />
                        Source
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {filter === 'All' && (
            <Reveal delay={80} className="h-full">
              <aside className="on-dark pattern-grid-dark relative flex h-full flex-col justify-between overflow-hidden border-4 border-ink bg-ink p-6 text-paper shadow-brutal sm:p-8">
                <GithubLogo
                  weight="fill"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 -right-10 h-60 w-60 text-paper/10"
                />
                <div className="relative">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-lemon">
                    // More on GitHub
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-black uppercase leading-[0.95] tracking-tight text-paper sm:text-4xl">
                    There's more where that came from.
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-paper/70">
                    Experiments, tiny tools, and half-finished ideas that somehow turned out useful.
                    Fork something or just poke around.
                  </p>
                </div>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-8 inline-flex w-fit items-center gap-2 border-[3px] border-paper bg-lemon px-4 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide text-ink transition-colors duration-150 hover:bg-brand"
                >
                  <GithubLogo weight="bold" size={17} aria-hidden="true" />
                  Browse repositories
                  <ArrowUpRight weight="bold" size={16} aria-hidden="true" />
                </a>
              </aside>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
