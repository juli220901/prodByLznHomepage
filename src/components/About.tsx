import { motion } from 'framer-motion'
import { Reveal } from './ui/Reveal'
import { Waveform } from './ui/Waveform'
import { site } from '../data/site'

/**
 * Porträt: solange kein Foto vorliegt, steht hier eine gestaltete Karte mit
 * dem Künstlernamen. Zum Ersetzen: Bild nach /public legen und den Block
 * unten durch <img src="/portrait.jpg" ... /> tauschen.
 */
export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -left-40 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-flame-600/10 blur-[130px]"
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950">
              <div className="grain-overlay absolute inset-0 opacity-20 mix-blend-overlay" />

              <div className="absolute inset-0 grid place-items-center p-8">
                <motion.span
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="font-display text-[clamp(2rem,8vw,4.5rem)] leading-none font-bold tracking-tight text-white/10"
                >
                  {site.name}
                </motion.span>
              </div>

              <div className="absolute inset-x-8 bottom-8 h-16 text-flame-500/40">
                <Waveform bars={40} />
              </div>
            </div>

            <div className="absolute -right-4 -bottom-6 rounded-2xl border border-white/10 bg-ink-850 px-6 py-4 shadow-2xl shadow-black/50">
              <p className="font-display text-2xl font-bold">Mix &amp; Master</p>
              <p className="text-sm text-ink-500">aus einer Hand</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-3 font-display text-xs font-medium tracking-[0.25em] text-flame-400 uppercase">
              <span className="h-px w-8 bg-flame-500/60" />
              Über mich
            </p>
            <h2 className="font-display text-4xl leading-[1.05] font-bold sm:text-5xl">
              Ich mache Musik — <span className="text-ink-500">deshalb höre ich anders hin.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 leading-relaxed text-ink-300">
              <p>
                Ich bin {site.name.charAt(0) + site.name.slice(1).toLowerCase()} — Artist und
                Engineer in Personalunion. Jeder Song, den du in den Referenzen hörst, ist von mir
                selbst gemischt und gemastert. Das heißt: Ich kenne beide Seiten des Tisches, die
                des Künstlers, der ein Gefühl im Kopf hat, und die des Technikers, der es hörbar
                machen muss.
              </p>
              <p>
                Genau da liegt für mich die Arbeit. Ein guter Mix ist kein Preset und keine
                Lautheitsschlacht, sondern die Entscheidung, was in diesem Song im Vordergrund
                stehen muss — und der Mut, alles andere zurückzunehmen.
              </p>
              <p>
                Wenn ich merke, dass das Problem nicht im Mix, sondern im Arrangement oder in der
                Aufnahme liegt, sage ich dir das. Lieber eine ehrliche Rückmeldung als ein
                aufpolierter Song, der trotzdem nicht funktioniert.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              {['Deutschrap', 'Pop', 'Hip-Hop', 'R&B', 'Vocal-Tuning', 'Analog + ITB'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-ink-300"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
