import { Section } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { process } from '../data/site'

export function Process() {
  return (
    <Section
      id="process"
      eyebrow="Ablauf"
      title={
        <>
          Von der Anfrage <span className="text-ink-500">zum Release.</span>
        </>
      }
      intro="Vier Schritte, klare Zuständigkeiten. Du musst nichts über Audiotechnik wissen — dafür bin ich da."
    >
      <ol className="relative">
        {/* Durchgehende Linie hinter den Schritten (nur ab Desktop) */}
        <div
          aria-hidden
          className="absolute top-0 left-[15px] hidden h-full w-px bg-gradient-to-b from-flame-500/50 via-white/10 to-transparent lg:block"
        />

        {process.map((item, i) => (
          <Reveal key={item.step} delay={i * 0.08}>
            <li className="relative border-b border-white/8 py-8 lg:pl-16">
              <span
                aria-hidden
                className="absolute top-9 left-0 hidden h-8 w-8 place-items-center rounded-full border border-flame-500/40 bg-ink-950 font-display text-xs font-bold text-flame-400 lg:grid"
              >
                {i + 1}
              </span>

              <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div>
                  <span className="font-display text-xs tracking-[0.2em] text-flame-500 lg:hidden">
                    SCHRITT {item.step}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold lg:mt-0 lg:text-2xl">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-2xl leading-relaxed text-ink-300">{item.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
