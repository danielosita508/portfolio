type SectionLabelProps = {
  index: string
  title: string
  swatch?: string
}

export function SectionLabel({ index, title, swatch = 'bg-brand' }: SectionLabelProps) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-ink">
      <span aria-hidden="true" className={`inline-block h-3 w-3 border-2 border-ink ${swatch}`} />
      <span>
        {index} / {title}
      </span>
      <span aria-hidden="true" className="inline-block h-[3px] w-10 bg-ink sm:w-16" />
    </p>
  )
}
