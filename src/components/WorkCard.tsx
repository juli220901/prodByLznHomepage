import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { useSpotifyMeta } from '../hooks/useSpotifyMeta'
import type { Work } from '../data/works'

type Props = {
  work: Work
  index: number
  /** Song ist im Player geladen. */
  isActive: boolean
  /** Song läuft gerade wirklich. */
  isPlaying: boolean
  onPlay: (work: Work) => void
}

export function WorkCard({ work, index, isActive, isPlaying, onPlay }: Props) {
  const { meta, loading } = useSpotifyMeta(work.url)

  // Spotify gewinnt, die lokalen Daten sind nur Fallback.
  const title = meta?.title || work.title
  const cover = meta?.thumbnail

  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={work.featured ? 'sm:col-span-2 sm:row-span-2' : ''}
    >
      <button
        type="button"
        onClick={() => onPlay(work)}
        aria-label={`${title} von ${work.artist} abspielen`}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-ink-850 text-left transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/60"
      >
        {/* Auf Handys quadratisch, ab sm füllt das Cover die Resthöhe der
            Grid-Zelle — dadurch sind alle Karten gleich hoch, auch die
            doppelt so großen Featured-Karten. */}
        <div className="relative aspect-square overflow-hidden bg-ink-800 sm:aspect-auto sm:min-h-[220px] sm:flex-1">
          {cover ? (
            <img
              src={cover}
              alt={`Cover: ${title}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            // Skeleton solange geladen wird, danach ein Platzhalter mit Initiale
            <div
              className={`absolute inset-0 grid place-items-center bg-gradient-to-br from-ink-800 to-ink-900 ${
                loading ? 'animate-pulse' : ''
              }`}
            >
              {!loading && (
                <span className="font-display text-5xl font-bold text-white/10">
                  {title.charAt(0)}
                </span>
              )}
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

          {/* Play-Button — bei aktivem Track dauerhaft sichtbar */}
          <div
            className={`absolute right-4 bottom-4 grid h-14 w-14 place-items-center rounded-full bg-flame-500 text-white shadow-lg shadow-black/40 transition-all duration-300 ${
              isActive
                ? 'translate-y-0 opacity-100'
                : 'translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
            }`}
          >
            {isPlaying ? (
              <Pause size={22} fill="currentColor" />
            ) : (
              <Play size={22} fill="currentColor" className="ml-0.5" />
            )}
          </div>

          <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1 font-display text-[10px] tracking-[0.15em] uppercase backdrop-blur-md">
            {work.role}
          </span>
        </div>

        <div className="relative flex shrink-0 items-start justify-between gap-4 p-5">
          <div className="min-w-0">
            <h3
              className={`truncate font-display font-bold transition-colors group-hover:text-flame-400 ${
                work.featured ? 'text-xl sm:text-2xl' : 'text-base'
              } ${isActive ? 'text-flame-400' : ''}`}
            >
              {title}
            </h3>
            <p className="mt-1 truncate text-sm text-ink-500">{work.artist}</p>
          </div>
          {work.year && (
            <span className="shrink-0 pt-1 font-display text-xs text-ink-500 tabular-nums">
              {work.year}
            </span>
          )}
        </div>
      </button>
    </motion.li>
  )
}
