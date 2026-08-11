import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import { Waveform } from './ui/Waveform'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Hintergrund: zwei weiche Lichtquellen + Raster + Grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-flame-500/18 blur-[140px]" />
        <div className="absolute top-40 -right-40 h-[420px] w-[520px] rounded-full bg-flame-600/10 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)',
          }}
        />
        <div className="grain-overlay absolute inset-0 opacity-[0.16] mix-blend-overlay" />
      </div>

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-flame-500" />
          </span>
          <p className="font-display text-xs tracking-[0.25em] text-ink-300 uppercase">
            Slots frei — {site.location}
          </p>
        </motion.div>

        <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.75rem,9vw,7rem)] leading-[0.92] font-bold tracking-tight">
          {['Dein Song,', 'wie er im Kopf', 'geklungen hat.'].map((line, i) => (
            <motion.span
              key={line}
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {i === 2 ? (
                <span className="bg-gradient-to-r from-flame-400 via-flame-500 to-flame-600 bg-clip-text text-transparent">
                  {line}
                </span>
              ) : (
                line
              )}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-xl text-lg leading-relaxed text-ink-300">
            Mixing und Mastering für Künstler, die es ernst meinen. Du schickst deine Stems, ich
            liefere einen Sound, der neben deinen Referenzen bestehen kann — mit klarer
            Kommunikation und Deadlines, die halten.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-flame-500 px-7 py-4 font-medium text-white transition-all hover:bg-flame-400 hover:shadow-[0_0_40px_-8px] hover:shadow-flame-500/70"
            >
              Projekt anfragen
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-medium transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <ArrowDown size={18} />
              Referenzen hören
            </a>
          </div>
        </motion.div>

        {/* Wellenform als Trennlinie zu den Kennzahlen */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.9 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 h-20 text-flame-500/25 sm:h-28"
        >
          <Waveform bars={96} />
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-4"
        >
          {site.stats.map((stat) => (
            <div key={stat.label} className="bg-ink-950 px-6 py-7">
              <dt className="font-display text-3xl font-bold sm:text-4xl">{stat.value}</dt>
              <dd className="mt-1.5 text-sm text-ink-500">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
