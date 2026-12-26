import { ArrowUp, GithubLogo, LinkedinLogo, XLogo } from '@phosphor-icons/react'
import { navLinks, profile } from '../data/portfolio'

const socialIcons = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
  x: XLogo,
} as const

export function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <a href="#home" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 -rotate-3 items-center justify-center border-[3px] border-ink bg-brand font-display text-base font-black text-ink shadow-brutal-sm">
              {profile.shortName}
            </span>
            <span className="font-display text-base font-black uppercase tracking-tight text-ink">
              {profile.name}
            </span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-6 text-plum">
            Full-stack developer building fast, accessible products with too much care and just enough
            coffee.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-display text-xs font-bold uppercase tracking-wider text-ink underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {profile.socials.map((social) => {
            const Icon = socialIcons[social.icon]
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.name} on ${social.label} (opens in a new tab)`}
                className="flex h-11 w-11 items-center justify-center border-[3px] border-ink bg-paper text-ink transition-colors duration-150 hover:bg-lemon"
              >
                <Icon weight="bold" size={20} aria-hidden="true" />
              </a>
            )
          })}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center border-[3px] border-ink bg-ink text-lemon transition-colors duration-150 hover:bg-brand hover:text-ink"
          >
            <ArrowUp weight="bold" size={20} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t-2 border-ink/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[11px] font-bold uppercase tracking-wider text-plum sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind &amp; strong coffee.</p>
        </div>
      </div>
    </footer>
  )
}
