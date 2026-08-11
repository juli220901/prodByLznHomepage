import { site } from '../data/site'

/**
 * Endlos laufendes Band. Die Liste wird verdoppelt und um -50% verschoben,
 * dadurch entsteht ein nahtloser Loop ohne JS.
 */
export function Marquee() {
  const items = [...site.credits, ...site.credits]

  return (
    <div className="relative flex overflow-hidden border-y border-white/8 bg-ink-900/40 py-6">
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(90deg, var(--color-ink-950) 0%, transparent 12%, transparent 88%, var(--color-ink-950) 100%)',
        }}
      />
      <div className="flex w-max animate-marquee items-center gap-12 pr-12">
        {items.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-12">
            <span className="font-display text-lg font-medium tracking-wide text-ink-500 whitespace-nowrap">
              {item}
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-flame-500/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
