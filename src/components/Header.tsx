import { useEffect, useState } from 'react'
import { ArrowUpRight, List, X } from '@phosphor-icons/react'
import { navLinks, profile } from '../data/portfolio'

type HeaderProps = {
  active: string
}

export function Header({ active }: HeaderProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 md:h-20">
        <a href="#home" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 rotate-[-4deg] items-center justify-center border-[3px] border-ink bg-brand font-display text-lg font-black text-ink shadow-brutal-sm transition-transform duration-150 group-hover:rotate-3">
            {profile.shortName}
          </span>
          <span className="hidden font-display text-lg font-black uppercase leading-none tracking-tight text-ink sm:block">
            {profile.name}
          </span>
          <span className="sr-only"> — home</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={`block px-3 py-2 font-display text-[13px] font-bold uppercase tracking-wider transition-colors duration-150 ${
                    active === link.id ? 'bg-ink text-lemon' : 'text-ink hover:bg-lemon'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 border-[3px] border-ink bg-ink px-4 py-2 font-display text-[13px] font-extrabold uppercase tracking-wider text-lemon shadow-brutal-sm transition-[transform,box-shadow,background-color,color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand hover:text-ink hover:shadow-brutal lg:inline-flex"
          >
            Let's talk
            <ArrowUpRight weight="bold" size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border-[3px] border-ink bg-lemon text-ink shadow-brutal-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X weight="bold" size={22} aria-hidden="true" /> : <List weight="bold" size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t-4 border-ink bg-paper md:hidden">
          <nav aria-label="Mobile primary">
            <ul className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
              {navLinks.map((link, index) => (
                <li key={link.href} className="border-b-2 border-line last:border-b-0">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === link.id ? 'true' : undefined}
                    className={`flex items-center justify-between py-3.5 font-display text-2xl font-black uppercase tracking-tight transition-colors duration-150 ${
                      active === link.id ? 'text-berry' : 'text-ink'
                    }`}
                  >
                    <span>
                      <span aria-hidden="true" className="mr-3 font-mono text-xs font-bold text-berry">
                        0{index + 1}
                      </span>
                      {link.label}
                    </span>
                    <ArrowUpRight weight="bold" size={22} className="text-berry" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 border-[3px] border-ink bg-brand px-4 py-3 font-display text-base font-extrabold uppercase tracking-wide text-ink shadow-brutal"
                >
                  Let's talk
                  <ArrowUpRight weight="bold" size={18} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
