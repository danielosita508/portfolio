import { Star } from '@phosphor-icons/react'
import { marqueeItems } from '../data/portfolio'

export function Marquee() {
  return (
    <div className="marquee overflow-hidden border-b-4 border-ink bg-ink py-4 text-paper" aria-hidden="true">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {marqueeItems.map((item, index) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="px-5 font-display text-xl font-black uppercase tracking-wide sm:px-7 sm:text-2xl">
                  {item}
                </span>
                <Star
                  weight="fill"
                  size={20}
                  className={index % 2 === 0 ? 'text-lemon' : 'text-brand'}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
