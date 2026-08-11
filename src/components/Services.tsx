import { Check, ArrowUpRight } from 'lucide-react'
import { Section } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { services } from '../data/site'

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Leistungen"
      title={
        <>
          Ein Preis, <span className="text-ink-500">keine Überraschungen.</span>
        </>
      }
      intro="Feste Pakete statt Stundensatz. Du weißt vorher, was du bekommst und was es kostet — inklusive Revisionen."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i * 0.1}>
            <article
              className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 ${
                service.featured
                  ? 'border-flame-500/40 bg-gradient-to-b from-flame-500/10 to-transparent'
                  : 'border-white/8 bg-white/[0.025] hover:border-white/20'
              }`}
            >
              {service.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-flame-500 px-3 py-1 font-display text-[10px] font-medium tracking-[0.15em] uppercase">
                  Beliebteste Wahl
                </span>
              )}

              <h3 className="font-display text-2xl font-bold">{service.name}</h3>
              <p className="mt-3 min-h-[3.5rem] text-sm leading-relaxed text-ink-300">
                {service.summary}
              </p>

              <div className="mt-6 flex items-baseline gap-2 border-t border-white/8 pt-6">
                <span className="font-display text-4xl font-bold">{service.price}</span>
                <span className="text-sm text-ink-500">{service.unit}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-ink-300">
                    <Check size={16} className="mt-0.5 shrink-0 text-flame-500" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-medium transition-all ${
                  service.featured
                    ? 'bg-flame-500 text-white hover:bg-flame-400'
                    : 'border border-white/15 hover:border-white/40 hover:bg-white/5'
                }`}
              >
                {service.name} anfragen
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <p className="mt-8 text-center text-sm text-ink-500">
          EPs und Alben ab drei Songs zum Paketpreis. Studenten und Newcomer fragen einfach nach —
          es findet sich fast immer eine Lösung.
        </p>
      </Reveal>
    </Section>
  )
}
