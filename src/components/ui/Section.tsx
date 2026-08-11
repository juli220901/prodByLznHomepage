import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  id: string
  eyebrow: string
  title: ReactNode
  intro?: string
  children: ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} className={`py-24 sm:py-32 ${className}`}>
      <div className="container-x">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 font-display text-xs font-medium tracking-[0.25em] text-flame-400 uppercase">
            <span className="h-px w-8 bg-flame-500/60" />
            {eyebrow}
          </p>
          <h2 className="max-w-3xl font-display text-4xl leading-[1.05] font-bold text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{intro}</p>}
        </Reveal>

        <div className="mt-14">{children}</div>
      </div>
    </section>
  )
}
