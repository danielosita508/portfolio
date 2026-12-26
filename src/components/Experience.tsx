import { education, recognition, roles } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-b-4 border-ink bg-paper">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <SectionLabel index="03" title="Experience" swatch="bg-lemon" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="experience-heading"
              className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl"
            >
              Six years of shipping, learning &amp; leading.
            </h2>
            <p className="mt-5 text-base leading-7 text-plum">
              From scrappy studio launches to production systems used by thousands every day — here's
              where the reps came from.
            </p>

            <div className="mt-8 border-4 border-ink bg-mist p-6 shadow-brutal">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-berry">
                Education
              </h3>
              <p className="mt-3 font-display text-xl font-extrabold leading-tight text-ink">
                {education.degree}
              </p>
              <p className="mt-1 text-sm font-medium leading-6 text-plum">
                {education.school} · {education.years}
              </p>

              <h3 className="mt-6 border-t-[3px] border-ink/15 pt-5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-berry">
                Recognition
              </h3>
              <ul className="mt-3 space-y-2.5">
                {recognition.map((item) => (
                  <li key={item} className="flex gap-3 text-sm font-medium leading-6 text-plum">
                    <span aria-hidden="true" className="mt-2 block h-2 w-2 shrink-0 border border-ink bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="space-y-0">
              {roles.map((job, index) => (
                <li key={`${job.company}-${job.period}`}>
                  <Reveal delay={index * 80}>
                    <div
                      className={`grid gap-3 border-t-4 border-ink py-8 sm:grid-cols-[160px_1fr] sm:gap-6 ${
                        index === 0 ? 'border-t-0 pt-0' : ''
                      }`}
                    >
                      <div>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-berry">
                          {job.period}
                        </p>
                        <span className="mt-2 inline-block border-2 border-ink bg-lemon px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                          {job.location}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-black uppercase leading-none tracking-tight text-ink sm:text-[1.7rem]">
                          {job.role}
                        </h3>
                        <p className="mt-2.5 font-display text-base font-extrabold text-berry">{job.company}</p>

                        <ul className="mt-4 space-y-2.5">
                          {job.points.map((point) => (
                            <li key={point} className="flex gap-3 text-[15px] leading-6 text-plum">
                              <span
                                aria-hidden="true"
                                className="mt-[9px] block h-2 w-2 shrink-0 border border-ink bg-brand"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${job.company} tech stack`}>
                          {job.stack.map((tech) => (
                            <li
                              key={tech}
                              className="border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-ink"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
